import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { NewsCategory, NewsItem } from "@/data/news";
import { englishNews } from "@/data/locales/en";
import { formatDateEn, formatDateSr } from "@/lib/format";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const categoryCovers: Record<NewsCategory, string> = {
  Догађаји: "/images/news/categories/events.svg",
  Сервиси: "/images/news/categories/services.svg",
  Инфраструктура: "/images/news/categories/infrastructure.svg",
  "Међународна сарадња": "/images/news/categories/international.svg",
  Обавештења: "/images/news/categories/announcements.svg",
};

export function NewsCard({ item, featured, className }: { item: NewsItem; featured?: boolean; className?: string }) {
  const { lang, t } = useLang();
  const translation = lang === "en" ? englishNews[item.slug] : undefined;
  return (
    <article className={cn("group relative flex flex-col border bg-background transition-colors hover:border-navy/40", className)}>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img
          src={categoryCovers[item.category] ?? item.image}
          alt=""
          width={1280}
          height={832}
          loading={featured ? "eager" : "lazy"}
          className="size-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-sm bg-background/95 px-2.5 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-navy">
          {t(item.category)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <time dateTime={item.date} className="font-mono text-xs text-muted-foreground">
          {lang === "en" ? formatDateEn(item.date) : formatDateSr(item.date)}
        </time>
        <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-navy">
          <Link to="/vesti/$slug" params={{ slug: item.slug }} className="after:absolute after:inset-0">
            {translation?.title ?? t(item.title)}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-body">{translation?.excerpt ?? t(item.excerpt)}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy">
          {t("Прочитајте целу вест")}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
