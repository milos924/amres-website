import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";

import { categoryLabels, type Audience, type ServiceCategory } from "@/data/services";
import { englishServices } from "@/data/locales/en";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Filter = "sve" | ServiceCategory;

export function ServiceCatalog({ audience, steps, showSteps = true }: { audience: Audience; steps: { title: string; text: string }[]; showSteps?: boolean }) {
  const [filter, setFilter] = useState<Filter>("sve");
  const { services } = useContent();
  const { lang, t } = useLang();
  const list = services.filter((s) => s.audience.includes(audience) && !(audience === "institucije" && (s.slug === "forum-za-administratore" || s.slug === "gds" || s.slug === "iamres-recnik" || s.slug === "iamres-nacin-rada" || s.slug === "iamres-mrps")));
  if (audience === "institucije") {
    const helpdeskIndex = list.findIndex((s) => s.slug === "helpdesk");
    const connectionIndex = list.findIndex((s) => s.slug === "povezivanje");
    if (helpdeskIndex >= 0 && connectionIndex >= 0) {
      const [helpdesk] = list.splice(helpdeskIndex, 1);
      list.splice(connectionIndex + 1, 0, helpdesk);
    }
  }
  const kobsonIndex = list.findIndex((s) => s.slug === "pristup-kobsonu");
  if (kobsonIndex >= 0) {
    const [kobson] = list.splice(kobsonIndex, 1);
    list.push(kobson);
  }
  const categories = (Object.keys(categoryLabels) as ServiceCategory[]).filter((c) => list.some((s) => s.category === c));
  const visible = list.filter((s) => filter === "sve" || s.category === filter);
  const defaultEligibility = lang === "en"
    ? "See the service details for eligibility information."
    : "Погледајте страницу услуге за услове коришћења.";

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "sve", label: t("Све услуге"), count: list.length },
    ...categories.map((c) => ({ id: c, label: t(categoryLabels[c]), count: list.filter((s) => s.category === c).length })),
  ];

  return (
    <div className="container-site py-14 lg:py-20">
      <div role="tablist" aria-label={t("Категорије услуга")} className="flex flex-wrap gap-2 border-b pb-5">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={filter === t.id}
            onClick={() => setFilter(t.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-sm font-medium transition-colors",
              filter === t.id ? "border-navy bg-navy text-primary-foreground" : "bg-background text-body hover:border-navy/50 hover:text-navy",
            )}
          >
            {t.label}
            <span className={cn("font-mono text-[0.7rem]", filter === t.id ? "text-primary-foreground/70" : "text-muted-foreground")}>{t.count}</span>
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((s) => (
          <li key={s.slug}>
            <Link
              to={s.slug === "pristup-kobsonu" ? (audience === "krajnji" ? "/krajnji-korisnici/kobson" : "/institucije/kobson") : "/usluge/$slug"}
              params={s.slug === "pristup-kobsonu" ? undefined : { slug: s.slug }}
              className="group flex h-full flex-col border bg-background p-7 transition-colors hover:border-navy/50"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-sm bg-mist text-navy transition-colors group-hover:bg-navy group-hover:text-primary-foreground">
                  <s.icon className="size-5" strokeWidth={1.6} />
                </span>
                <span className="eyebrow text-muted-foreground">{t(categoryLabels[s.category])}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold">{lang === "en" ? englishServices[s.slug]?.title ?? t(s.title) : s.title}</h3>
              <p className="mt-2 text-justify text-sm leading-relaxed text-body">{lang === "en" ? englishServices[s.slug]?.short ?? t(s.short) : s.short}</p>
              <p className="mt-5 flex gap-2 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
                <Check className="mt-0.5 size-3.5 shrink-0 text-success" />
                <span><span className="font-semibold text-foreground">{t("Право коришћења: ")}</span>{lang === "en" ? (englishServices[s.slug]?.eligibility || t(s.eligibility) || defaultEligibility) : (s.eligibility || defaultEligibility)}</span>
              </p>
              <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy">
                {t("Процедура и детаљи")}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {showSteps && (
        <section className="mt-20 border bg-mist p-8 md:p-12" aria-labelledby="kako-do-usluge">
          <p className="eyebrow text-signal-strong">{t("Корак по корак")}</p>
          <h2 id="kako-do-usluge" className="mt-3 text-2xl font-semibold md:text-3xl">{t("Како до услуге")}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.title} className="relative border-t-2 border-navy pt-5">
                <span className="font-mono text-sm font-semibold text-signal-strong">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold">{t(st.title)}</h3>
                <p className="mt-2 text-justify text-sm leading-relaxed text-body">{t(st.text)}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
