import { createFileRoute } from "@tanstack/react-router";
import { Headset, Mail, MapPin } from "lucide-react";

import { PageHeader } from "@/components/site/PageHeader";
import { site, telHref } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { useLang } from "@/lib/i18n";
import { serbianLatin } from "@/lib/serbian";

export const Route = createFileRoute("/kontakt")({
  head: () => ({ meta: pageMeta("Контакт", "Контакт АМРЕС-а: Helpdesk 24/7, телефони, имејл и адреса – Булевар краља Александра 90, Београд.") }),
  component: Page,
});

function Page() {
  const { t, lang } = useLang();
  return (
    <>
      <PageHeader eyebrow="Контакт" title="Контакт" intro={t("Ту смо за питања институција и крајњих корисника.")} crumbs={[{ label: "Контакт" }]} />
      <div className="container-site py-14">
        <div className="grid gap-px border bg-border md:grid-cols-3">
          <div className="bg-background p-6"><Mail className="size-5 text-signal-strong" /><h2 className="mt-3 font-semibold">{t("Општи упити")}</h2><a href={`mailto:${site.emailGeneral}`} className="mt-2 block text-sm text-navy">{site.emailGeneral}</a>{site.phones.map((p) => <a key={p} href={telHref(p)} className="block text-sm text-body">{p}</a>)}</div>
          <div className="bg-ink p-6 text-ink-muted"><Headset className="size-5 text-signal" /><h2 className="mt-3 font-semibold text-ink-foreground">Helpdesk 24/7</h2><a href={`mailto:${site.emailHelpdesk}`} className="mt-2 block text-sm text-ink-foreground">{site.emailHelpdesk}</a><a href={telHref(site.supportPhone)} className="block text-sm">{site.supportPhone}</a><p className="mt-2 text-xs">{t("Хитни мрежни инциденти – свакодневно, 0–24 h.")}</p></div>
          <div className="bg-background p-6"><MapPin className="size-5 text-signal-strong" /><h2 className="mt-3 font-semibold">{t("Адреса и седиште")}</h2><p className="mt-2 text-sm text-body">{lang === "en" ? serbianLatin(site.addressLine1) : site.addressLine1}<br />{lang === "en" ? serbianLatin(site.addressLine2) : site.addressLine2}</p><p className="mt-2 text-xs text-muted-foreground">{t("Радно време: радним данима 08–16 h")}</p></div>
        </div>
        <div className="relative mt-12">
          <iframe
            title={t("Мапа – АМРЕС, Булевар краља Александра 90")}
            className="h-[520px] w-full border md:h-[620px]"
            loading="lazy"
            src={`https://maps.google.com/maps?q=${encodeURIComponent("AMRES, Bulevar kralja Aleksandra 90, Beograd 125709")}&z=17&output=embed`}
          />
          <div aria-label={t("Локација на мапи")} className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
            <MapPin className="size-12 fill-signal text-signal-strong drop-shadow-md" strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </>
  );
}
