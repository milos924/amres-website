import { createFileRoute } from "@tanstack/react-router";

import { AppLink } from "@/components/site/AppLink";
import { SimplePage } from "@/components/site/ContentPage";
import { amresExtraLinks, amresLinks, endUserColumns, institutionColumns } from "@/data/navigation";
import { pageMeta } from "@/lib/seo";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/mapa-sajta")({
  head: () => ({ meta: pageMeta("Мапа сајта", "Преглед свих страница АМРЕС веб-сајта.") }),
  component: Page,
});

function Page() {
  const { lang, t } = useLang();
  const groups = [
    { title: "АМРЕС", links: [...amresLinks, ...amresExtraLinks] },
    { title: "Институције", links: institutionColumns.flatMap((c) => c.links) },
    { title: "Крајњи корисници", links: endUserColumns.flatMap((c) => c.links) },
  ];
  return (
    <SimplePage title="Мапа сајта">
      <div className="grid gap-10 md:grid-cols-3">
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="eyebrow mb-4 text-navy">{t(g.title)}</h2>
            <ul className="space-y-2 text-sm">
              {g.links.map((l, i) => <li key={i}><AppLink href={l.href} className="text-body hover:text-navy">{l.label[lang] || l.label.sr}</AppLink></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <ul className="mt-10 flex flex-wrap gap-6 border-t pt-6 text-sm">
        <li><AppLink href={{ to: "/vesti" }} className="text-navy">{t("Вести")}</AppLink></li>
        <li><AppLink href={{ to: "/dogadjaji" }} className="text-navy">{t("Догађаји")}</AppLink></li>
        <li><AppLink href={{ to: "/kontakt" }} className="text-navy">{t("Контакт")}</AppLink></li>
      </ul>
    </SimplePage>
  );
}
