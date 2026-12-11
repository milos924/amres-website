import { createFileRoute } from "@tanstack/react-router";
import { Fragment } from "react";

import { AppLink } from "@/components/site/AppLink";
import { PageHeader } from "@/components/site/PageHeader";
import { SidebarLayout } from "@/components/site/SidebarLayout";
import { WebProxyNavigation } from "@/components/site/WebProxyNavigation";
import { institutionServiceSidebar } from "@/data/institution-service-sidebar";
import { englishServices } from "@/data/locales/en";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/veb-proksi")({
  component: WebProxyPage,
});

function WebProxyPage() {
  const { lang } = useLang();
  const { services } = useContent();
  const english = lang === "en";
  const service = services.find((item) => item.slug === "veb-proksi");
  const translation = englishServices["veb-proksi"];
  const description = (english ? translation?.description : undefined) ?? service?.description ?? [];
  const sections = (english ? translation?.content : undefined) ?? service?.content ?? [];

  return (
    <>
      <PageHeader
        eyebrow={english ? "Institutions · Services" : "Институције · Услуге"}
        title={english ? "Web proxy" : "Веб-прокси"}
        crumbs={[{ label: english ? "Institutions" : "Институције" }, { label: english ? "Web proxy" : "Веб-прокси" }]}
      />
      <SidebarLayout
        groups={institutionServiceSidebar}
        rightAside={<WebProxyNavigation />}
        layoutClassName="container-site grid gap-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)_15rem] lg:gap-6 lg:py-20"
      >
        <article className="prose-amres min-w-0 w-full max-w-[57.5rem]" lang={english ? "en" : undefined}>
          {description.map((paragraph, index) => <p key={index}>{renderInlineLinks(paragraph)}</p>)}
          {sections.map((section, sectionIndex) => (
            <section key={section.id ?? section.heading ?? `web-proxy-${sectionIndex}`} className={section.heading ? "mt-10" : undefined}>
              {section.heading && <h2 id={section.id}>{section.heading}</h2>}
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <Fragment key={paragraphIndex}>
                  <p>{renderInlineLinks(paragraph)}</p>
                  {section.image && section.imageAfterParagraph === paragraphIndex + 1 && <WebProxyImage src={section.image.src} alt={section.image.alt} />}
                </Fragment>
              ))}
              {section.image && section.imageAfterParagraph === undefined && <WebProxyImage src={section.image.src} alt={section.image.alt} />}
              {section.list && <ul>{section.list.map((item) => <li key={item}>{renderInlineLinks(item)}</li>)}</ul>}
            </section>
          ))}
        </article>
      </SidebarLayout>
    </>
  );
}

function WebProxyImage({ src, alt }: { src: string; alt: string }) {
  return <figure className="my-8 overflow-hidden rounded-sm border bg-background p-3"><img src={src} alt={alt} className="mx-auto h-auto max-h-[520px] max-w-full object-contain" loading="lazy" /></figure>;
}

function renderInlineLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) {
      return part.split(/(\*\*[^*]+\*\*|_[^_]+_|\*[^*]+\*)/g).map((inline, inlineIndex) => {
        if (inline.startsWith("**") && inline.endsWith("**")) return <strong key={`${index}-${inlineIndex}`}>{inline.slice(2, -2)}</strong>;
        if ((inline.startsWith("_") && inline.endsWith("_")) || (inline.startsWith("*") && inline.endsWith("*"))) return <em key={`${index}-${inlineIndex}`}>{inline.slice(1, -1)}</em>;
        return inline;
      });
    }
    const [, label, href] = match;
    if (!label || !href) return part;
    const serviceSlug = href.match(/^\/usluge\/([^/#]+)$/)?.[1];
    if (serviceSlug) return <AppLink key={index} href={{ service: serviceSlug }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
    const external = /^https?:\/\//.test(href);
    return <a key={index} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</a>;
  });
}
