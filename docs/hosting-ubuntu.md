# Hostovanje AMRES sajta na Ubuntu VM-u

Ovo uputstvo podiže produkcionu Node.js verziju sajta iza Apache-a. Apache prima javne HTTP/HTTPS zahteve, a Node aplikacija sluša samo lokalno na `127.0.0.1:3000`.

```text
Internet → Apache :80/:443 → AMRES aplikacija :3000 (localhost)
```

Uputstvo je pisano za Ubuntu Server 24.04 LTS. Potreban je domen čiji DNS A zapis pokazuje na javnu IPv4 adresu VM-a. Dodaj AAAA zapis samo ako je IPv6 ispravno podešen i dostupan.

## 1. Priprema servera

Prijavi se preko SSH naloga sa `sudo` privilegijama. Otvori SSH i web portove u UFW-u i, ako ih provajder ima, u cloud firewall-u:

```bash
sudo apt update
sudo apt upgrade -y
sudo apt install -y ca-certificates curl git apache2

sudo ufw allow OpenSSH
sudo ufw allow 'Apache Full'
sudo ufw enable
sudo ufw status
```

Najpre dozvoli SSH, da ne izgubiš pristup kada uključiš firewall. U firewall-u provajdera takođe dozvoli TCP 22, 80 i 443; port 3000 ne otvaraj javno.

## 2. Instalacija Node.js-a

Projekat koristi Vite 8 i zahteva Node.js 20.19+ ili 22.12+. U produkciji koristi Node.js 22 LTS. NodeSource paketno uputstvo podržava Ubuntu 24.04:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x -o /tmp/nodesource_setup.sh
sudo -E bash /tmp/nodesource_setup.sh
sudo apt install -y nodejs

node --version
npm --version
```

Vite kompatibilnost proveri u [zvaničnom Vite vodiču](https://vite.dev/guide/), a komande za Node.js instalaciju u [NodeSource uputstvu](https://github.com/nodesource/distributions#installation-instructions-deb).

## 3. Preuzimanje i izgradnja aplikacije

Napravi posebnog sistemskog korisnika za aplikaciju. Zameni `<GIT_REPOSITORY_URL>` stvarnom HTTPS ili SSH adresom svog repozitorijuma:

```bash
sudo useradd --system --user-group --create-home \
  --home-dir /opt/amres-site --shell /usr/sbin/nologin amres-site

sudo -u amres-site git clone <GIT_REPOSITORY_URL> /opt/amres-site/current
sudo -u amres-site bash -c \
  'cd /opt/amres-site/current && npm ci && npm run build'
```

Build je podešen za Nitro `node-server` i treba da napravi `/.output/server/index.mjs` u direktorijumu projekta. Aplikaciju pokrećeš komandom `npm start`; `npm run dev` je samo za razvoj.

Ako su za build potrebne promenljive `VITE_*`, obezbedi ih pre `npm run build`-a. Vrednosti prefiksirane sa `VITE_` ulaze u JavaScript koji se šalje pregledaču, zato u njih ne stavljaj tajne. Posebno ograniči API ključ za Google Translate na potreban API i domen, ako je ta opcija uključena.

## 4. Podešavanje engleskog prevoda

Za prevod dinamičkog sadržaja aplikacija poziva Google Cloud Translation sa servera. API ključ se čuva samo na serveru i ne šalje se u JavaScript pregledača. U Google Cloud projektu uključi Cloud Translation API i napravi ključ ograničen na taj API; po mogućnosti ograniči ga i na izlaznu IP adresu servera.

Za lokalni razvoj prosledi ključ procesu koji pokreće Vite. U PowerShell-u:

```powershell
$env:GOOGLE_TRANSLATE_API_KEY = "tvoj_google_cloud_api_ključ"
npm run dev
```

Napravi zaštićenu datoteku sa promenljivom okruženja:

```bash
sudo install -d -o root -g amres-site -m 0750 /etc/amres-site
sudo install -o root -g amres-site -m 0640 /dev/null /etc/amres-site/amres-site.env
sudo nano /etc/amres-site/amres-site.env
```

U datoteku upiši:

```text
GOOGLE_TRANSLATE_API_KEY=твој_google_cloud_api_кључ
```

## 5. Pokretanje preko systemd-a

U projektu postoji systemd jedinica [deploy/amres-site.service](../deploy/amres-site.service). Instaliraj je i pokreni servis:

```bash
sudo install -m 0644 /opt/amres-site/current/deploy/amres-site.service \
  /etc/systemd/system/amres-site.service
sudo systemctl daemon-reload
sudo systemctl enable --now amres-site
sudo systemctl status amres-site
curl -I http://127.0.0.1:3000
```

Jedinica pokreće Node kao `amres-site`, vezuje ga samo za localhost i automatski ga podiže nakon pada ili restarta servera.

## 6. Podešavanje Apache-a

U [deploy/apache-vhost.conf](../deploy/apache-vhost.conf) zameni `example.org` i `www.example.org` svojim domenima. Zatim uključi potrebne Apache module i instaliraj virtual host:

```bash
sudo a2enmod proxy proxy_http headers
sudo install -m 0644 /opt/amres-site/current/deploy/apache-vhost.conf \
  /etc/apache2/sites-available/amres-site.conf
sudo a2ensite amres-site.conf
sudo a2dissite 000-default.conf
sudo apache2ctl configtest
sudo systemctl reload apache2
```

Otvori `http://tvoj-domen` u pregledaču. Ako ne radi, proveri DNS, firewall provajdera, Apache logove (`/var/log/apache2/amres-site-error.log`) i `sudo journalctl -u amres-site -n 100 --no-pager`. Apache koristi `mod_proxy` i `mod_proxy_http` da zahteve prosledi Node serveru; `ProxyRequests Off` ostavlja konfiguraciju u reverse-proxy režimu. [Apache reverse-proxy dokumentacija](https://httpd.apache.org/docs/2.4/howto/reverse_proxy.html)

## 7. HTTPS sertifikat

Kada DNS pokazuje na VM i HTTP stranica radi, instaliraj Certbot preko Snap-a i izdaj sertifikat. Zameni primere stvarnim domenima:

```bash
sudo apt install -y snapd
sudo snap install --classic certbot
sudo ln -sfn /snap/bin/certbot /usr/local/bin/certbot
sudo certbot --apache -d example.org -d www.example.org
sudo certbot renew --dry-run
```

Certbot će izmeniti Apache konfiguraciju i uključiti HTTPS. Zvanična [Certbot uputstva za Apache](https://certbot.eff.org/instructions?os=snap&ws=apache) sadrže aktuelne korake za instalaciju i obnovu sertifikata.

## 8. Objavljivanje narednih izmena

Kada je nova izmena dostupna na grani koju server prati:

```bash
sudo -u amres-site git -C /opt/amres-site/current pull --ff-only
sudo -u amres-site npm --prefix /opt/amres-site/current ci
sudo -u amres-site npm --prefix /opt/amres-site/current run build
sudo systemctl restart amres-site
sudo systemctl status amres-site
```

Za logove:

```bash
sudo journalctl -u amres-site -f
```

Za promenu Node porta izmeni `PORT` u systemd jedinici i Node adresu u `ProxyPass` i `ProxyPassReverse` direktivama u Apache konfiguraciji. Zatim izvrši `sudo systemctl daemon-reload`, proveri Apache komandom `sudo apache2ctl configtest` i restartuj oba servisa.
