import newsArchive from "./news-archive.json";

export const newsCategories = ["Догађаји", "Сервиси", "Инфраструктура", "Међународна сарадња", "Обавештења"] as const;
export type NewsCategory = (typeof newsCategories)[number];

export type NewsItem = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  category: NewsCategory;
  excerpt: string;
  image: string;
  articleImage?: string;
  galleryImages?: string[];
  hideArticleImage?: boolean;
  links?: { label: string; href: string }[];
  body: string[];
};

export const NEWS_PAGE_SIZE = 9;

export const news: NewsItem[] = newsArchive as NewsItem[];

export function getNews(slug: string) {
  return news.find((n) => n.slug === slug);
}

export type NewsQuery = { q?: string | undefined; kategorija?: string | undefined; strana?: number | undefined };

/** Filters the archive by free-text search and category, newest first, and paginates. */
export function queryNews(items: NewsItem[], query: NewsQuery, pageSize = NEWS_PAGE_SIZE) {
  const term = query.q?.trim().toLocaleLowerCase("sr") ?? "";
  const filtered = items
    .filter((n) => !query.kategorija || n.category === query.kategorija)
    .filter(
      (n) =>
        !term ||
        n.title.toLocaleLowerCase("sr").includes(term) ||
        n.excerpt.toLocaleLowerCase("sr").includes(term),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(Math.max(1, query.strana ?? 1), totalPages);
  return {
    items: filtered.slice((page - 1) * pageSize, page * pageSize),
    total: filtered.length,
    page,
    totalPages,
  };
}
