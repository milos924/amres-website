import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { PageHeader } from "@/components/site/PageHeader";
import { NewsCard } from "@/components/site/NewsCard";
import { newsCategories, queryNews } from "@/data/news";
import { useContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

type Search = { q?: string | undefined; kategorija?: string | undefined; strana?: number | undefined };

export const Route = createFileRoute("/vesti/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s["q"] === "string" && s["q"] ? s["q"] : undefined,
    kategorija: typeof s["kategorija"] === "string" && s["kategorija"] ? s["kategorija"] : undefined,
    strana: Number(s["strana"]) > 1 ? Number(s["strana"]) : undefined,
  }),
  head: () => ({ meta: pageMeta("Вести и саопштења", "Архива вести, обавештења и саопштења Академске мреже Републике Србије.") }),
  component: NewsArchive,
});

function NewsArchive() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/vesti/" });
  const { news } = useContent();
  const { t } = useLang();
  const result = queryNews(news, search);

  return (
    <>
      <PageHeader eyebrow={t("Актуелно")} title={t("Вести и саопштења")} intro={t("Најновије информације, догађаји и обавештења.")} crumbs={[{ label: t("Вести") }]} />
      <div className="container-site py-14">
        <div className="flex flex-col gap-4 border-b pb-6 md:flex-row md:items-center md:justify-between">
          <label className="relative block w-full md:max-w-sm">
            <span className="sr-only">{t("Претрага вести")}</span>
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              defaultValue={search.q ?? ""}
              placeholder={t("Претражите вести…")}
              onChange={(e) => navigate({ search: (p) => ({ ...p, q: e.target.value || undefined, strana: undefined }), replace: true })}
              className="h-11 w-full rounded-sm border bg-background pl-10 pr-3 text-sm text-foreground outline-none focus:border-signal"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {[undefined, ...newsCategories].map((c) => (
              <Link
                key={c ?? "sve"}
                to="/vesti"
                search={(p) => ({ ...p, kategorija: c, strana: undefined })}
                className={cn("rounded-sm border px-3 py-1.5 text-sm", search.kategorija === c ? "border-navy bg-navy text-primary-foreground" : "text-body hover:border-navy/50")}
              >
                {c ? t(c) : t("Све")}
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{t("Пронађено:")} {result.total}</p>
        {result.items.length === 0 ? (
          <p className="mt-10 text-body">{t("Нема вести за изабране критеријуме.")}</p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {result.items.map((n) => <NewsCard key={n.slug} item={n} />)}
          </div>
        )}
        {result.totalPages > 1 && (
          <nav aria-label={t("Пагинација")} className="mt-12 flex justify-center gap-2">
            {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                to="/vesti"
                search={(s) => ({ ...s, strana: p > 1 ? p : undefined })}
                aria-current={p === result.page ? "page" : undefined}
                className={cn("flex size-10 items-center justify-center rounded-sm border font-mono text-sm", p === result.page ? "border-navy bg-navy text-primary-foreground" : "hover:border-navy/50")}
              >
                {p}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
