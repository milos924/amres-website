import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, FileText } from "lucide-react";

import { AmresPage } from "@/components/site/ContentPage";
import { pageMeta } from "@/lib/seo";
import { documents } from "@/data/documents";
import { englishDocumentCategories, englishDocumentTitle } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";

const categoryOrder = [
  "Оснивачки акти",
  "Пословници",
  "Правилници",
  "Годишњи програм и извештаји",
  "Решења и остали документи",
  "Услови коришћења",
  "План јавних набавки",
  "Информатор о раду",
];

const groupedDocuments = categoryOrder
  .map((category) => ({
    category,
    items: documents.filter((document) => document.cat === category),
  }))
  .filter((group) => group.items.length > 0);

export const Route = createFileRoute("/dokumenti")({
  head: () => ({ meta: pageMeta("Документи", "Оснивачки акти, правилници, програми и извештаји АМРЕС-а.") }),
  component: Page,
});

function Page() {
  const { lang } = useLang();
  const english = lang === "en";
  return (
    <AmresPage title="Документи" intro="Званични акти и документи установе.">
      <div className="max-w-5xl space-y-12">
        {groupedDocuments.map(({ category, items }) => {
          const id = category === "Оснивачки акти" ? "Odluke_o_osnivanju" : undefined;

          return (
            <section key={category} id={id} className="scroll-mt-28">
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-border pb-3">
                <h2 className="text-2xl font-semibold text-foreground">{english ? englishDocumentCategories[category] ?? category : category}</h2>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{items.length} {english ? "documents" : "докумената"}</span>
              </div>
              <ul className="grid grid-cols-1 gap-3">
                {items.map((document) => (
                  <li key={document.title}>
                    <a
                      href={document.href}
                      className="group flex h-full items-start gap-3 rounded-sm border border-border bg-background p-4 transition-colors hover:border-navy/40 hover:bg-mist"
                    >
                      <FileText className="mt-0.5 size-5 shrink-0 text-signal-strong" aria-hidden="true" />
                      <span className="min-w-0 flex-1 text-sm leading-relaxed text-foreground">{english ? englishDocumentTitle(document.title) : document.title}</span>
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-navy" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </AmresPage>
  );
}
