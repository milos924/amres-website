import { createFileRoute, notFound } from "@tanstack/react-router";

import { NewsCard } from "@/components/site/NewsCard";
import { PageHeader } from "@/components/site/PageHeader";
import { getNews } from "@/data/news";
import { englishNews } from "@/data/locales/en";
import { formatDateEn, formatDateSr } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/vesti/$slug")({
  loader: ({ params }) => ({ slug: params.slug }),
  head: ({ loaderData }) => {
    const n = loaderData ? getNews(loaderData.slug) : undefined;
    return { meta: n ? pageMeta(n.title, n.excerpt, "article") : [{ title: "Вест није пронађена | АМРЕС" }, { name: "robots", content: "noindex" }] };
  },
  component: Article,
});

function Article() {
  const { slug } = Route.useLoaderData();
  const { news } = useContent();
  const { lang, t } = useLang();
  const n = news.find((item) => item.slug === slug);
  if (!n) throw notFound();
  const translation = lang === "en" ? englishNews[n.slug] : undefined;
  const title = translation?.title ?? t(n.title);
  const related = news.filter((x) => x.slug !== n.slug && x.category === n.category).slice(0, 3);
  return (
    <>
      <PageHeader
        eyebrow={`${t(n.category)} · ${lang === "en" ? formatDateEn(n.date) : formatDateSr(n.date)}`}
        title={title}
        titleClassName={n.slug === "ministar-ristic-posetio-amres" ? "text-2xl font-semibold leading-[1.1] md:text-3xl" : undefined}
        crumbs={[{ label: t("Вести"), href: { to: "/vesti" } }, { label: title }]}
      />
      <article className="container-site max-w-4xl py-14">
        {!n.hideArticleImage && <img src={n.articleImage ?? n.image} alt={n.articleImage ? title : ""} width={n.slug === "eduroam-na-preko-2000-lokacija" ? 300 : 1280} height={n.slug === "eduroam-na-preko-2000-lokacija" ? 120 : 832} className={n.slug === "eduroam-na-preko-2000-lokacija" ? "mx-auto block h-auto w-full max-w-[300px] object-contain" : n.slug === "iamres-edugain" ? "mx-auto block h-auto max-h-48 max-w-[300px] object-contain" : "aspect-[16/8] w-full object-cover"} />}
        <div className="prose-amres mt-6">
          {(translation?.body ?? n.body).map((p, i) => <p key={i}>{t(p)}</p>)}
        </div>
        {n.galleryImages && n.galleryImages.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {n.galleryImages.map((src, i) => (
              <img key={src} src={src} alt={`${title} — ${i + 2}`} width={1280} height={832} className="h-auto max-h-[32rem] w-full bg-mist object-contain" loading="lazy" />
            ))}
          </div>
        )}
        {n.links && (
          <ul className="mt-6 space-y-2 text-sm">
            {n.links.map((link) => <li key={link.href}><a className="text-navy underline underline-offset-4" href={link.href}>{t(link.label)}</a></li>)}
          </ul>
        )}
      </article>
      {related.length > 0 && (
        <section className="border-t bg-mist py-14">
          <div className="container-site">
            <h2 className="text-2xl font-semibold">{t("Повезане вести")}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">{related.map((r) => <NewsCard key={r.slug} item={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
