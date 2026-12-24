import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { footerColumns } from "@/data/navigation";
import { site, telHref } from "@/data/site";
import { useLang } from "@/lib/i18n";
import { OPEN_COOKIE_SETTINGS_EVENT } from "./CookieConsent";

import { AppLink } from "./AppLink";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

const heading = "eyebrow mb-5 text-ink-foreground";
const link = "text-sm text-ink-muted transition-colors hover:text-signal";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-muted">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="container-site relative">
        <div className="grid gap-10 border-b border-ink-line py-14 md:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Link to="/" aria-label={t({ sr: "АМРЕС – почетна страна", en: "AMRES – homepage" })}>
              <Logo tone="footer" />
            </Link>
            <p className="mt-6 text-sm leading-relaxed">
              {t({
                sr: "Академска мрежа Републике Србије повезује универзитете, институте и образовне установе у јединствену академску мрежу, омогућавајући развој науке, образовања и међународне сарадње.",
                en: "The Academic Network of the Republic of Serbia connects universities, institutes and educational institutions in one academic network, supporting science, education and international cooperation.",
              })}
            </p>
            <p className="mt-4 font-mono text-[0.7rem] tracking-wide text-ink-muted/80">
              ПИБ {site.pib} · МБ {site.mb}
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((col) => (
              <nav key={col.title.sr} aria-label={t(col.title)}>
                <p className={heading}>{t(col.title)}</p>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label.sr}>
                      <AppLink href={l.href} className={link}>
                        {t(l.label)}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <p className={heading}>{t({ sr: "Контакт", en: "Contact" })}</p>
              <ul className="space-y-3 text-sm">
                {site.phones.map((p) => (
                  <li key={p}>
                    <a href={telHref(p)} className={`${link} flex items-center gap-2`}>
                      <Phone className="size-3.5 text-signal" aria-hidden="true" />
                      {p}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.emailGeneral}`} className={`${link} flex min-w-0 items-center gap-2`}>
                    <Mail className="size-4 shrink-0 text-signal" aria-hidden="true" />
                    <span className="whitespace-nowrap">{site.emailGeneral}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.emailHelpdesk}`} className={`${link} flex min-w-0 items-center gap-2`}>
                    <Mail className="size-4 shrink-0 text-signal" aria-hidden="true" />
                    <span className="whitespace-nowrap">{site.emailHelpdesk}</span>
                  </a>
                </li>
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-signal" aria-hidden="true" />
                  <address className="not-italic leading-relaxed">
                    {site.addressLine1}
                    <br />
                    {site.addressLine2}
                  </address>
                </li>
              </ul>
            </div>

            <div>
              <p className={heading}>{t({ sr: "Пратите нас", en: "Follow us" })}</p>
              <ul className="space-y-3">
                {site.socials.map((s) => (
                  <li key={s.id}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${link} group flex items-center gap-3`}>
                      <span className="flex size-8 items-center justify-center rounded-sm border border-ink-line transition-colors group-hover:border-signal group-hover:text-signal">
                        <SocialIcon id={s.id} />
                      </span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>© 2026 АМРЕС – Академска мрежа Републике Србије. {t({ sr: "Сва права задржана.", en: "All rights reserved." })}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/politika-privatnosti" className={link + " text-xs"}>
                {t({ sr: "Политика приватности", en: "Privacy policy" })}
              </Link>
            </li>
            <li>
              <Link to="/uslovi-koriscenja" className={link + " text-xs"}>
                {t({ sr: "Услови коришћења", en: "Terms of use" })}
              </Link>
            </li>
            <li>
              <Link to="/mapa-sajta" className={link + " text-xs"}>
                {t({ sr: "Мапа сајта", en: "Sitemap" })}
              </Link>
            </li>
            <li>
              <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))} className={link + " text-xs"}>
                {t({ sr: "Подешавања колачића", en: "Cookie settings" })}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
