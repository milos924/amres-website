import { createFileRoute } from "@tanstack/react-router";
import { Fragment } from "react";

import { AppLink } from "@/components/site/AppLink";
import { englishServices } from "@/data/locales/en";
import { services } from "@/data/services";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/digitalni-sertifikati/")({
  component: DigitalCertificatesIndex,
});

function DigitalCertificatesIndex() {
  const { lang } = useLang();
  const sections = (lang === "en" ? englishServices["digitalni-sertifikati"]?.content : undefined)
    ?? services.find((service) => service.slug === "digitalni-sertifikati")?.content;

  if (!sections) return null;

  return (
    <div>
      {sections.map((section, sectionIndex) => (
        <section key={section.id ?? section.heading ?? `certificate-section-${sectionIndex}`} className={sectionIndex > 0 ? "mt-8" : undefined}>
          {section.heading && <h2 id={section.id}>{section.heading}</h2>}
          {section.paragraphs?.map((paragraph, paragraphIndex) => (
            <Fragment key={paragraphIndex}><p>{renderInlineLinks(paragraph)}</p></Fragment>
          ))}
          {section.list && <ul>{section.list.map((item) => <li key={item}>{renderInlineLinks(item)}</li>)}</ul>}
        </section>
      ))}
    </div>
  );
}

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
