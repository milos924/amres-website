import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { Fragment } from "react";

import { AppLink } from "@/components/site/AppLink";
import { englishServices } from "@/data/locales/en";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionSideNav } from "@/components/site/SectionSideNav";
import { SidebarLayout } from "@/components/site/SidebarLayout";
import { iamresFederationLinks, institutionServiceSidebar } from "@/data/institution-service-sidebar";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";

function renderInlineLinks(text: string) {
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

    const [, label, href] = match;
    if (!label || !href) return part;
    const serviceSlug = href.match(/^\/usluge\/([^/#]+)$/)?.[1];
    if (serviceSlug) {
      return <AppLink key={index} href={{ service: serviceSlug }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
    }

    const external = /^https?:\/\//.test(href);
    return <a key={index} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</a>;
  });
}

export const Route = createFileRoute("/institucije/iamres-federacija-identiteta")({
  component: FederationPage,
});

function FederationPage() {
  const { lang } = useLang();
  const { services } = useContent();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname.includes("/lista-korisnika-i-servisa") || pathname.includes("/davaoci-identiteta")) return <Outlet />;

  const english = lang === "en";
  const service = services.find((item) => item.slug === "iamres-federacija");
  const sections = (english ? englishServices["iamres-federacija"]?.content : undefined) ?? service?.content;

  return (
    <>
      <PageHeader
        eyebrow={english ? "Institutions · Services" : "Институције · Услуге"}
        title={english ? "iAMRES Identity Federation" : "иАМРЕС Федерација идентитета"}
        crumbs={[{ label: english ? "Institutions" : "Институције" }, { label: english ? "iAMRES Identity Federation" : "иАМРЕС Федерација идентитета" }]}
      />
      <SidebarLayout
        groups={institutionServiceSidebar}
        layoutClassName="container-site grid gap-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)_15rem] lg:gap-6 lg:py-20"
        rightAside={<SectionSideNav title={{ sr: "иАМРЕС Федерација идентитета", en: "Identity Federation" }} links={iamresFederationLinks} />}
      >
        <article className="prose-amres min-w-0 w-full max-w-[57.5rem]">
          {sections?.map((section, sectionIndex) => (
            <section key={section.id ?? section.heading ?? `section-${sectionIndex}`} className={section.heading ? "mt-10" : undefined}>
              {section.heading && <h2 id={section.id}>{section.heading}</h2>}
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <Fragment key={paragraphIndex}>
                  <p>{renderInlineLinks(paragraph)}</p>
                  {section.image && section.imageAfterParagraph === paragraphIndex + 1 && (
                    <FederationImage src={section.image.src} alt={section.image.alt} href={section.image.href} />
                  )}
                </Fragment>
              ))}
              {section.list && <ul>{section.list.map((item) => <li key={item}>{renderInlineLinks(item)}</li>)}</ul>}
              {section.image && section.imageAfterParagraph === undefined && (
                <FederationImage src={section.image.src} alt={section.image.alt} href={section.image.href} />
              )}
              {section.video && (
                <div className="my-8 aspect-video overflow-hidden rounded-sm border bg-ink">
                  <iframe src={section.video} title={section.heading ?? "eduGAIN"} className="size-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                </div>
              )}
            </section>
          ))}
        </article>
      </SidebarLayout>
    </>
  );
}

function FederationImage({ src, alt, href }: { src: string; alt: string; href?: string }) {
  const image = <img src={src} alt={alt} className="mx-auto h-auto max-h-[360px] max-w-full object-contain" loading="lazy" />;
  return (
    <figure className="my-8 overflow-hidden rounded-sm border bg-background p-3">
      {href ? <a href={href} target="_blank" rel="noreferrer">{image}</a> : image}
    </figure>
  );
}
