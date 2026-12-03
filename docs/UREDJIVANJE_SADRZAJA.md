# Localno uređivanje sadržaja sajta

Sav sadržaj sajta je u lokalnim fajlovima projekta. Nije potreban admin panel, baza ili nalog.

## Gde menjati sadržaj

- Početna strana i njene kartice/statistika: `src/data/homepage.ts`
- Vesti i slike vesti: `src/data/news.ts`
- Događaji: `src/data/events.ts`
- Usluge i opisi: `src/data/services.ts`
- Informativne stranice: `src/data/info-pages.ts`
- Navigacija i linkovi: `src/data/navigation.ts`
- Osnovni podaci za kontakt i naziv: `src/data/site.ts`
- Dokumenti, infrastruktura, organizacija, međunarodni projekti, istorija, nabavke, pravne stranice i koraci u katalogu usluga: odgovarajući fajlovi u `src/data/`

## Zamena slike

1. Kopiraj sliku u odgovarajući folder, na primer `public/images/news/` ili `public/images/brand/`.
2. U odgovarajućem fajlu u `src/data/` promeni putanju. Javne slike koriste putanju od korena sajta, npr. `/images/news/nova-vest.jpg`.
3. Sačuvaj fajl i pokreni pregled sajta. Promena postaje javna kada objaviš novu verziju projekta iz Lovable-a.

## Dodavanje sadržaja

Za novu vest, događaj ili uslugu kopiraj postojeći objekat u odgovarajućem fajlu i promeni njegova polja. `slug` mora biti jedinstven i koristi mala latinična slova, brojeve i crtice. Komponente i stranice same prikazuju unose iz ovih fajlova.
