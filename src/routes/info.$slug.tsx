import { createFileRoute, notFound } from "@tanstack/react-router";
import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/site/PageHeader";
import { AppLink } from "@/components/site/AppLink";
import { AmresUserDirectory } from "@/components/site/AmresUserDirectory";
import { SidebarLayout, type SidebarGroup } from "@/components/site/SidebarLayout";
import { WebProxyNavigation } from "@/components/site/WebProxyNavigation";
import { endUserSidebar, institutionSidebar } from "@/components/site/sidebars";
import { getInfoPage, type InfoPage } from "@/data/info-pages";
import { pageMeta } from "@/lib/seo";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { serbianLatin } from "@/lib/serbian";

function renderInlineLinks(text: string) {
  const noticePrefix = "**! Напомена**:";
  if (text.startsWith(noticePrefix)) {
    return <><strong className="text-orange-600"><span className="mr-0.5">!</span>Напомена</strong>:{renderInlineLinks(text.slice(noticePrefix.length))}</>;
  }
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) {
      return part.split(/(\*\*[^*]+\*\*|_[^_]+_|\*[^*]+\*)/g).map((inlinePart, inlineIndex) => {
        if (inlinePart.startsWith("**") && inlinePart.endsWith("**")) {
          return <strong key={`${index}-${inlineIndex}`}>{inlinePart.slice(2, -2)}</strong>;
        }
        if ((inlinePart.startsWith("_") && inlinePart.endsWith("_")) || (inlinePart.startsWith("*") && inlinePart.endsWith("*"))) {
          return <em key={`${index}-${inlineIndex}`}>{inlinePart.slice(1, -1)}</em>;
        }
        return inlinePart;
      });
    }
    const label = match[1];
    const href = match[2];
    if (!label || !href) return part;
    if (href === "/usluge-za-krajnje-korisnike") {
      return <AppLink key={index} href={{ to: "/usluge-za-krajnje-korisnike" }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
    }
    const serviceMatch = href.match(/^\/usluge\/([^/#]+)$/);
    const serviceSlug = serviceMatch?.[1];
    if (serviceSlug) {
      return <AppLink key={index} href={{ service: serviceSlug }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
    }
    const isWebLink = /^https?:\/\//.test(href);
    return (
      <a
        key={index}
        href={href}
        target={isWebLink ? "_blank" : undefined}
        rel={isWebLink ? "noreferrer" : undefined}
        className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong"
      >
        {label}
      </a>
    );
  });
}

export const Route = createFileRoute("/info/$slug")({
  loader: ({ params }) => ({ slug: params.slug }),
  head: ({ loaderData }) => {
    const p = loaderData ? getInfoPage(loaderData.slug) : undefined;
    return { meta: p ? pageMeta(p.title, p.intro) : [{ title: "Страница није пронађена | АМРЕС" }, { name: "robots", content: "noindex" }] };
  },
  component: InfoPageView,
});

function InfoPageView() {
  const { slug } = Route.useLoaderData();
  return <InfoPageContent slug={slug} />;
}

export function InfoPageContent({ slug, page: directPage, groups, rightAside }: { slug?: string; page?: InfoPage; groups?: SidebarGroup[]; rightAside?: ReactNode }) {
  const { infoPages } = useContent();
  const { t, lang } = useLang();
  const p = directPage ?? infoPages.find((page) => page.slug === slug);
  if (!p) throw notFound();
  const isInst = p.group === "institucije";

  return (
    <>
      <PageHeader
        eyebrow={isInst ? `${t("Институције")} · ${t("Опште информације")}` : `${t("Крајњи корисници")} · ${t("Опште информације")}`}
        title={t(p.title)}
        crumbs={[
          isInst
            ? { label: t("Институције"), href: { to: "/usluge-za-institucije" } }
            : { label: t("Крајњи корисници"), href: { to: "/usluge-za-krajnje-korisnike" } },
          { label: t(p.title) },
        ]}
      />
      <SidebarLayout
        groups={groups ?? (isInst ? institutionSidebar : endUserSidebar)}
        layoutClassName={rightAside
          ? "container-site grid gap-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)_15rem] lg:gap-6 lg:py-20"
          : p.slug === "nacin-rada-amres-proksi-uredjaja"
            ? "container-site grid gap-8 py-14 lg:grid-cols-[17rem_minmax(0,1fr)_14rem] lg:gap-8 lg:py-20"
            : undefined}
        rightAside={rightAside ?? (p.slug === "nacin-rada-amres-proksi-uredjaja" ? <WebProxyNavigation /> : undefined)}
      >
        <article className={p.slug === "spisak-amres-korisnika" ? "min-w-0" : "prose-amres max-w-[57.5rem]"}>
          {p.slug === "spisak-amres-korisnika" ? <AmresUserDirectory /> : <>
          {p.intro && <p>{renderInlineLinks(t(p.intro))}</p>}
          {p.sections.map((s, index) => (
            <section key={`${s.heading ?? "section"}-${index}`}>
              {s.heading && s.headingLevel === 3 ? <h3 id={s.id}>{t(s.heading)}</h3> : s.heading ? <h2 id={s.id}>{t(s.heading)}</h2> : null}
              {s.paragraphs?.map((paragraph, i) => <p key={i}>{renderInlineLinks(t(paragraph))}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{renderInlineLinks(lang === "en" && p.slug === "iamres-lista-korisnika-i-servisa" ? serbianLatin(t(li)) : t(li))}</li>
                  ))}
                </ul>
              )}
              {s.table && (
                <div className="my-6 overflow-x-auto rounded-lg border border-border">
                  <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                    <thead className="bg-mist text-navy">
                      <tr>{s.table.headers.map((header) => <th key={header} className="border-b border-border px-4 py-3 font-semibold">{t(header)}</th>)}</tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="even:bg-mist/50">
                          {row.map((cell, cellIndex) => <td key={cellIndex} className="border-b border-border/70 px-4 py-3 align-top">{t(cell)}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
          </>}
        </article>
        {p.callout && (
          <div className="mt-10 flex max-w-[57.5rem] gap-4 border-l-2 border-signal bg-mist p-6 text-sm leading-relaxed text-body">
            <Info className="size-5 shrink-0 text-signal-strong" />
            <p>{renderInlineLinks(p.callout)}</p>
          </div>
        )}
      </SidebarLayout>
    </>
  );
}
