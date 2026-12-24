import { FileDown, Headset, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";

import type { NavLink } from "@/data/navigation";
import { site, telHref } from "@/data/site";

import { AppLink } from "./AppLink";
import { useLang } from "@/lib/i18n";

export type SidebarGroup = { title: string; links: NavLink[] };
export type Download = { label: string; href: string; meta?: string | undefined };

type Props = { groups: SidebarGroup[]; downloads?: Download[] | undefined; children: ReactNode; rightAside?: ReactNode; layoutClassName?: string };

export function SidebarLayout({ groups, downloads, children, rightAside, layoutClassName }: Props) {
  const { lang, t } = useLang();
  return (
    <div className={layoutClassName ?? "container-site grid gap-12 py-14 lg:grid-cols-[17rem_1fr] lg:gap-16 lg:py-20"}>
      <aside className="order-2 space-y-8 lg:order-1">
        <div className="space-y-8 lg:sticky lg:top-28">
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="eyebrow mb-3 text-muted-foreground">{t(g.title)}</p>
              <ul className="border-l">
                {g.links.map((l) => (
                  <li key={l.label.sr}>
                    <AppLink
                      href={l.href}
                      className="-ml-px block border-l-2 border-transparent py-2 pl-4 text-sm text-body transition-colors hover:border-signal hover:text-navy"
                      activeClassName="!border-navy font-semibold !text-navy"
                    >
                      {l.label[lang] || l.label.sr}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {downloads && downloads.length > 0 && (
            <div>
              <p className="eyebrow mb-3 text-muted-foreground">{t("Документи")}</p>
              <ul className="space-y-2">
                {downloads.map((d) => (
                  <li key={d.label}>
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-sm border bg-background p-3 text-sm transition-colors hover:border-signal"
                    >
                      <FileDown className="mt-0.5 size-4 shrink-0 text-signal-strong" />
                      <span>
                        <span className="block font-medium text-foreground group-hover:text-navy">{t(d.label)}</span>
                        {d.meta && <span className="text-xs text-muted-foreground">{d.meta}</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-sm bg-ink p-5 text-sm text-ink-muted">
            <p className="flex items-center gap-2 font-semibold text-ink-foreground">
              <Headset className="size-4 text-signal" /> Helpdesk 24/7
            </p>
            <p className="mt-2 leading-relaxed">{t({ sr: "Техничка подршка за АМРЕС кориснике, сваког дана.", en: "Technical support for AMRES users, every day." })}</p>
            <a href={telHref(site.supportPhone)} className="mt-4 flex items-center gap-2 text-ink-foreground hover:text-signal">
              <Phone className="size-3.5" /> {site.supportPhone}
            </a>
            <a href={`mailto:${site.emailHelpdesk}`} className="mt-2 flex items-center gap-2 text-ink-foreground hover:text-signal">
              <Mail className="size-3.5" /> {site.emailHelpdesk}
            </a>
          </div>
        </div>
      </aside>
      <div className="order-1 min-w-0 lg:order-2">{children}</div>
      {rightAside && <div className="order-3 min-w-0 lg:order-3">{rightAside}</div>}
    </div>
  );
}
