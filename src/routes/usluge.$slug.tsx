import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Fragment } from "react";
import { ArrowRight, ArrowUpRight, Check, TriangleAlert, Users } from "lucide-react";

import { PageHeader } from "@/components/site/PageHeader";
import { SectionSideNav } from "@/components/site/SectionSideNav";
import { SidebarLayout, type SidebarGroup } from "@/components/site/SidebarLayout";
import { WebProxyNavigation } from "@/components/site/WebProxyNavigation";
import { AppLink } from "@/components/site/AppLink";
import { Button } from "@/components/ui/button";
import { categoryLabels, getService } from "@/data/services";
import { iamresFederationLinks, videoConferenceLinks } from "@/data/institution-service-sidebar";
import { englishCopy, englishServices } from "@/data/locales/en";
import { pageMeta } from "@/lib/seo";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";

function renderInlineLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) {
      return part.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((inline, inlineIndex) => {
        if (inline.startsWith("**") && inline.endsWith("**")) {
          return <strong key={`${index}-${inlineIndex}`}>{inline.slice(2, -2)}</strong>;
        }
        if (inline.startsWith("*") && inline.endsWith("*")) {
          return <em key={`${index}-${inlineIndex}`}>{inline.slice(1, -1)}</em>;
        }
        return inline;
      });
    }
    const label = match[1];
    const href = match[2];
    if (!label || !href) return part;
    const servicePath = href.match(/^\/usluge\/([^/#]+)$/);
    const serviceSlug = servicePath?.[1];
    if (serviceSlug) {
      return <AppLink key={index} href={{ service: serviceSlug }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
    }
    const external = /^https?:\/\//.test(href);
    return <a key={index} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</a>;
  });
}

function ServiceSectionImage({ image, alt }: { image: { src: string; href?: string; size?: "compact" }; alt: string }) {
  return (
    <figure className="my-8 overflow-hidden rounded-sm border bg-background p-3">
      {image.href ? (
        <a href={image.href} target="_blank" rel="noreferrer">
          <img src={image.src} alt={alt} className={image.size === "compact" ? "mx-auto h-auto max-h-[360px] max-w-[360px] object-contain" : "mx-auto h-auto max-h-[520px] w-full object-contain"} loading="lazy" />
        </a>
      ) : (
        <img src={image.src} alt={alt} className={image.size === "compact" ? "mx-auto h-auto max-h-[360px] max-w-[360px] object-contain" : "mx-auto h-auto max-h-[520px] w-full object-contain"} loading="lazy" />
      )}
    </figure>
  );
}

export const Route = createFileRoute("/usluge/$slug")({
  loader: ({ params }) => ({ slug: params.slug }),
  head: ({ loaderData }) => {
    const s = loaderData ? getService(loaderData.slug) : undefined;
    const translation = s ? englishServices[s.slug] : undefined;
    const title = s?.slug === "iamres-mrps" ? translation?.title ?? s.title : s?.title;
    const description = s?.slug === "iamres-mrps" ? translation?.short ?? s.short : s?.short;
    return { meta: s && title && description ? pageMeta(title, description) : [{ title: "Услуга није пронађена | АМРЕС" }, { name: "robots", content: "noindex" }] };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const { services } = useContent();
  const { lang, t } = useLang();
  const s = services.find((service) => service.slug === slug);
  if (!s) throw notFound();
  const alwaysEnglish = s.slug === "iamres-mrps";
  const pageT = (label: string) => alwaysEnglish ? englishCopy[label] ?? label : t(label);
  const forInstitutions = s.audience.includes("institucije");
  const translation = alwaysEnglish || lang === "en" ? englishServices[s.slug] : undefined;
  const serviceTitle = translation?.title ?? (lang === "en" ? t(s.title) : s.title);
  const serviceShort = translation?.short ?? (lang === "en" ? t(s.short) : s.short);
  const serviceDescription = translation?.description ?? s.description;
  const serviceContent = translation?.content ?? s.content;
  const related = services.filter((x) =>
    x.slug !== s.slug &&
    x.category === s.category &&
    !(["eduroam", "eduroam-krajnji-korisnici"].includes(x.slug) && ["eduroam", "eduroam-krajnji-korisnici"].includes(s.slug)),
  );

  const groups: SidebarGroup[] = [
    {
      title: s.slug === "video-konferencije" || s.slug === "gds" || s.slug === "gatekeeper" || s.slug === "multipoint-video-konferencije"
        ? (lang === "en" ? "Videoconferencing" : "Видео-конференције")
        : pageT(categoryLabels[s.category]),
      links: ["video-konferencije", "gds", "gatekeeper", "multipoint-video-konferencije"].includes(s.slug)
        ? [
            { label: { sr: "GDS", en: "GDS" }, href: { service: "gds" } },
            { label: { sr: "Gatekeeper", en: "Gatekeeper" }, href: { service: "gatekeeper" } },
            { label: { sr: "Multipoint видео-конференције", en: "Multipoint videoconferencing" }, href: { service: "multipoint-video-konferencije" } },
          ]
        : related.map((r) => {
        const englishTitle = englishServices[r.slug]?.title ?? englishCopy[r.title] ?? r.title;
        const label = alwaysEnglish ? englishTitle : r.title;
        return { label: { sr: label, en: englishTitle }, href: { service: r.slug } };
      }),
    },
    {
      title: pageT("Услуге"),
      links: [
        { label: { sr: alwaysEnglish ? "Services for institutions" : "Услуге за институције", en: pageT("Услуге за институције") }, href: { to: "/usluge-za-institucije" } },
        { label: { sr: alwaysEnglish ? "Services for end users" : "Услуге за крајње кориснике", en: pageT("Услуге за крајње кориснике") }, href: { to: "/usluge-za-krajnje-korisnike" } },
      ],
    },
  ];

  const videoConferenceSlugs = ["video-konferencije", "gds", "gatekeeper", "multipoint-video-konferencije"];
  const iamresSectionSlugs = ["iamres-recnik", "iamres-nacin-rada", "iamres-mrps"];
  const rightAside = videoConferenceSlugs.includes(s.slug)
    ? <SectionSideNav title={{ sr: "Видео-конференције", en: "Videoconferencing" }} links={videoConferenceLinks} />
    : iamresSectionSlugs.includes(s.slug)
      ? <SectionSideNav title={{ sr: "иАМРЕС Федерација идентитета", en: "Identity Federation" }} links={iamresFederationLinks} />
      : s.slug === "filtriranje-saobracaja"
        ? <WebProxyNavigation />
        : undefined;

  return (
    <>
      <PageHeader
        eyebrow={alwaysEnglish ? "iAMRES Identity Federation" : s.slug === "helpdesk" ? pageT("Кориснички сервиси") : pageT(categoryLabels[s.category])}
        title={serviceTitle}
        intro={serviceShort}
        crumbs={[
          forInstitutions
            ? { label: pageT("Институције"), href: { to: "/usluge-za-institucije" } }
            : { label: pageT("Крајњи корисници"), href: { to: "/usluge-za-krajnje-korisnike" } },
          { label: serviceTitle },
        ]}
        aside={
          <span className="hidden size-24 shrink-0 items-center justify-center rounded-sm bg-navy text-primary-foreground md:flex">
            <s.icon className="size-10" strokeWidth={1.4} />
          </span>
        }
      />
      <SidebarLayout
        groups={groups}
        layoutClassName={rightAside
          ? "container-site grid gap-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)_15rem] lg:gap-6 lg:py-20"
          : undefined}
        rightAside={rightAside}
      >
        {s.callout && (
          <aside
            className={s.slug === "vpn-krajnji-korisnici"
              ? "mb-8 max-w-[57.5rem] rounded-sm border-2 border-amber-500 bg-amber-50 p-5 text-base font-semibold leading-relaxed text-amber-950 shadow-sm md:p-6"
              : "mb-8 max-w-[57.5rem] border-l-2 border-signal bg-mist p-5 text-sm leading-relaxed text-body"}
            role={s.slug === "vpn-krajnji-korisnici" ? "alert" : undefined}
          >
            {s.slug === "vpn-krajnji-korisnici" && <TriangleAlert className="mr-2 inline size-5 -translate-y-0.5 text-amber-700" aria-hidden="true" />}
            {renderInlineLinks(translation?.callout ?? t(s.callout))}
          </aside>
        )}
        <div className="prose-amres max-w-[57.5rem]" lang={alwaysEnglish || lang === "en" ? "en" : undefined}>
          {serviceDescription.map((p, i) => (
            <p key={i}>
              {renderInlineLinks(t(p))}
            </p>
          ))}
          {serviceContent?.map((section, sectionIndex) => (
            <section key={section.id ?? section.heading ?? sectionIndex} className="mt-10">
              {section.heading && <h2 id={section.id}>{t(section.heading)}</h2>}
              {section.image && section.imageAfterParagraph === 0 && <ServiceSectionImage image={section.image} alt={t(section.image.alt)} />}
              {section.paragraphs?.map((paragraph, i) => (
                <Fragment key={i}>
                  <p className={s.slug.startsWith("vpn") && paragraph.trimStart().startsWith("Напомена:") ? "font-semibold text-red-700" : undefined}>{renderInlineLinks(t(paragraph))}</p>
                  {section.image && section.imageAfterParagraph === i + 1 && <ServiceSectionImage image={section.image} alt={t(section.image.alt)} />}
                </Fragment>
              ))}
              {section.list && <ul>{section.list.map((item) => <li key={item}>{renderInlineLinks(t(item))}</li>)}</ul>}
              {section.orderedList && <ol className="list-decimal pl-6">{section.orderedList.map((item) => <li key={item}>{renderInlineLinks(t(item))}</li>)}</ol>}
              {section.image && section.imageAfterParagraph === undefined && <ServiceSectionImage image={section.image} alt={t(section.image.alt)} />}
              {section.table && (
                <div className="my-8 overflow-x-auto rounded-lg border border-border">
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead className="bg-signal text-black"><tr>{section.table.headers.map((header) => <th key={header} className="border-b border-signal-strong px-4 py-3 font-semibold text-black">{t(header)}</th>)}</tr></thead>
                    <tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex} className="even:bg-mist/50">{row.map((cell, cellIndex) => <td key={cellIndex} className="border-b border-border/70 px-4 py-3 align-top">{renderInlineLinks(t(cell))}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {section.video && (
                <div className="my-8 aspect-video overflow-hidden rounded-sm border bg-ink">
                  <iframe
                    src={section.video}
                    title={section.heading
                      ? t(section.heading)
                      : s.slug.startsWith("eduroam")
                        ? (lang === "en" ? "Video about eduroam" : t("Видео о eduroam"))
                        : t("Видео о eduGAIN")}
                    className="size-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
            </section>
          ))}
        </div>
        {!(["povezivanje", "dns-hosting", "registracija-domena", "digitalni-sertifikati", "filtriranje-saobracaja", "csirt", "iamres-federacija", "video-konferencije", "multipoint-video-konferencije", "gds", "gatekeeper", "iamres-recnik", "iamres-nacin-rada", "iamres-mrps", "tcs-procedura", "forum-za-administratore", "medija-portal", "elearning", "elearning-krajnji-korisnici", "veb-proksi", "veb-proksi-krajnji-korisnici", "vpn", "vpn-krajnji-korisnici", "veb-konferencije", "filesender", "eduroam", "eduroam-krajnji-korisnici", "klijentski-sertifikati"].includes(s.slug)) && <>
        <div className="mt-10 grid max-w-[57.5rem] gap-6 md:grid-cols-2">
          <div className="border p-6">
            <p className="eyebrow text-signal-strong">{t("Могућности")}</p>
            <ul className="mt-4 space-y-3">
              {s.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-body">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" />
                  {translation?.features?.[s.features.indexOf(f)] ?? t(f)}
                </li>
              ))}
            </ul>
          </div>
          <div className="border bg-mist p-6">
            <p className="eyebrow flex items-center gap-2 text-signal-strong">
              <Users className="size-3.5" /> {t("Ко може да користи")}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-body">{translation?.eligibility ?? t(s.eligibility)}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.audience.map((a) => (
                <span key={a} className="rounded-sm border bg-background px-2.5 py-1 text-xs font-medium text-navy">
                  {a === "institucije" ? t("Институције") : t("Крајњи корисници")}
                </span>
              ))}
            </div>
          </div>
        </div>

        {!(["registracija-domena", "veb-proksi", "veb-proksi-krajnji-korisnici", "vpn", "vpn-krajnji-korisnici", "gatekeeper", "tcs-procedura", "iamres-recnik", "iamres-nacin-rada", "iamres-mrps"].includes(s.slug)) && <section className="mt-14 max-w-[57.5rem]" aria-labelledby="aktivacija">
          <h2 id="aktivacija" className="text-2xl font-semibold">{t(s.slug === "helpdesk" ? "Како остварити подршку" : "Како активирати услугу")}</h2>
          <ol className="mt-6 space-y-0">
            {s.steps.map((st, i) => (
              <li key={i} className="flex gap-5 border-t py-5">
                <span className="font-mono text-sm font-semibold text-signal-strong">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-body">{translation?.steps?.[s.steps.indexOf(st)] ?? t(st)}</span>
              </li>
            ))}
          </ol>
        </section>}
        </>}

        {s.slug !== "iamres-mrps" && <div className="mt-10 flex max-w-[57.5rem] flex-wrap gap-3">
          {s.external && (
            <Button asChild variant="navy" size="xl">
              <a href={s.external.href} target="_blank" rel="noopener noreferrer">
                {translation?.external?.label ?? s.external.label} <ArrowUpRight />
              </a>
            </Button>
          )}
          {!(["povezivanje", "multipoint-video-konferencije", "gds", "filtriranje-saobracaja", "veb-proksi", "dns-hosting", "forum-za-administratore", "medija-portal", "elearning", "veb-proksi-krajnji-korisnici", "vpn-krajnji-korisnici", "veb-konferencije", "eduroam-krajnji-korisnici"].includes(s.slug)) && <Button asChild variant={s.external ? "outline" : "navy"} size="xl">
            <Link to="/kontakt">
              {t("Контактирајте нас")} <ArrowRight />
            </Link>
          </Button>}
        </div>}
      </SidebarLayout>
    </>
  );
}
