import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";

import { AmresPage } from "@/components/site/ContentPage";
import { procurementCategories, procurementCopy } from "@/data/procurement";
import { pageMeta } from "@/lib/seo";
import { useLang } from "@/lib/i18n";

type ProcurementSearch = { kategorija?: string };

export const Route = createFileRoute("/nabavke")({
  validateSearch: (search: Record<string, unknown>): ProcurementSearch => ({
    kategorija: typeof search.kategorija === "string" ? search.kategorija : undefined,
  }),
  head: () => ({ meta: pageMeta("Набавке", "Јавне набавке АМРЕС-а, набавке мале вредности и набавке на које се ЗЈН не примењује.") }),
  component: Page,
});

const categoryDescription: Record<string, string> = {
  javne: procurementCopy.publicDescription,
  "male-vrednosti": procurementCopy.smallValueDescription,
  "bez-zjn": procurementCopy.excludedDescription,
};

function Page() {
  const { t } = useLang();
  const { kategorija } = Route.useSearch();
  const selected = procurementCategories.find((item) => item.id === kategorija);

  return (
    <AmresPage title="Набавке" intro={selected?.title ?? procurementCopy.intro}>
      {selected ? (
        <section className="max-w-5xl">
          <Link to="/nabavke" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline">
            <ArrowLeft className="size-4" /> {t(procurementCopy.allCategories)}
          </Link>
          {selected.entries.length > 0 ? (
            <div className="divide-y border">
              {selected.entries.map((entry) => (
                <details key={entry.title} className="group bg-background open:bg-mist/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                    <span className="font-medium leading-relaxed text-foreground">{t(entry.title)}</span>
                    <span className="shrink-0 rounded-sm bg-mist px-2.5 py-1 font-mono text-xs text-body">
                      {entry.documents.length} {t(procurementCopy.documentCount)}
                    </span>
                  </summary>
                  {entry.documents.length > 0 && (
                    <div className="border-t px-5 py-4">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t(procurementCopy.documentation)}</p>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {entry.documents.map((document) => (
                          <li key={`${document.label}-${document.href}`}>
                            <a href={document.href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 rounded-sm border bg-background p-3 text-sm text-navy transition-colors hover:border-navy/50 hover:bg-mist">
                              <FileText className="mt-0.5 size-4 shrink-0 text-signal-strong" />
                              <span>{t(document.label)}</span>
                              <ArrowUpRight className="ml-auto mt-0.5 size-3.5 shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </details>
              ))}
            </div>
          ) : (
            <div className="border bg-mist p-6">
              <p className="text-justify text-sm leading-relaxed text-body">{t(procurementCopy.noDocuments)}</p>
              <a href={selected.sourceUrl} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline">
                {t("Изворна страница")} <ArrowUpRight className="size-4" />
              </a>
            </div>
          )}
        </section>
      ) : (
        <ul className="grid max-w-5xl gap-5 md:grid-cols-3">
          {procurementCategories.map((item, index) => {
            const documentTotal = item.entries.reduce((total, entry) => total + entry.documents.length, 0);
            return (
              <li key={item.id}>
                <Link to="/nabavke" search={{ kategorija: item.id }} className="group flex h-full flex-col border bg-background p-6 transition-colors hover:border-navy/50 hover:bg-mist">
                  <span className="font-mono text-xs text-signal-strong">0{index + 1}</span>
                  <h2 className="mt-4 text-lg font-semibold leading-snug text-foreground">{t(item.title)}</h2>
                  <p className="mt-3 text-justify text-sm leading-relaxed text-body">{t(categoryDescription[item.id])}</p>
                  {item.entries.length > 0 && (
                    <p className="mt-4 font-mono text-xs text-muted-foreground">{item.entries.length} {t("поступака")} · {documentTotal} {t("докумената")}</p>
                  )}
                  <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-semibold text-navy">
                    {t("Отвори категорију")} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </AmresPage>
  );
}
