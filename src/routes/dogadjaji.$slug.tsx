import { createFileRoute, notFound } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/site/PageHeader";
import { getEvent, type EventContentBlock } from "@/data/events";
import { englishEvents } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";

function renderLinkedText(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const inlinePattern = /\[([^\]]+)\]\(([^)]+)\)|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;
  let lastIndex = 0;

  for (const match of text.matchAll(inlinePattern)) {
    const [markdown, label, href, bold, italic] = match;
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(text.slice(lastIndex, index));
    if (href && label) {
      const external = /^https?:\/\//.test(href);
      const renderedLabel = label.startsWith("**") && label.endsWith("**")
        ? <strong>{label.slice(2, -2)}</strong>
        : label.startsWith("*") && label.endsWith("*")
          ? <em>{label.slice(1, -1)}</em>
          : label;
      parts.push(<a key={`${href}-${index}`} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="text-navy underline underline-offset-4">{renderedLabel}</a>);
    } else if (bold) {
      parts.push(<strong key={`bold-${index}`}>{bold.slice(2, -2)}</strong>);
    } else if (italic) {
      parts.push(<em key={`italic-${index}`}>{italic.slice(1, -1)}</em>);
    }
    lastIndex = index + markdown.length;
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export const Route = createFileRoute("/dogadjaji/$slug")({
  loader: ({ params }) => ({ slug: params.slug }),
  head: ({ loaderData }) => {
    const event = loaderData ? getEvent(loaderData.slug) : undefined;
    return event
      ? { meta: [{ title: `${event.title} | АМРЕС` }, { name: "description", content: event.description }] }
      : { meta: [{ title: "Догађај није пронађен | АМРЕС" }, { name: "robots", content: "noindex" }] };
  },
  component: EventPage,
});

function EventPage() {
  const { slug } = Route.useLoaderData();
  const { lang, t } = useLang();
  const event = getEvent(slug);
  if (!event || event.externalUrl) throw notFound();
  const translation = lang === "en" ? englishEvents[event.slug] : undefined;
  const title = translation?.title ?? t(event.title);
  const contentBlocks: EventContentBlock[] | undefined = translation?.contentBlocks
    ?? (translation?.details ? translation.details.map((paragraph) => ({ paragraph })) : event.contentBlocks ?? event.details?.map((paragraph) => ({ paragraph })));

  return (
    <>
      <PageHeader
        eyebrow={event.contentBlocks && !translation?.contentBlocks || event.slug.startsWith("iamres-trening") ? undefined : `${t(event.type)} · ${translation?.dateLabel ?? event.dateLabel}`}
        title={title}
        intro={event.contentBlocks && !translation?.contentBlocks || event.slug.startsWith("iamres-trening") ? undefined : translation?.description ?? t(event.description)}
        crumbs={[{ label: t("Догађаји"), href: { to: "/dogadjaji" } }, { label: title }]}
      />
      <article className="container-site max-w-4xl py-14">
        <div className="prose-amres mt-8">
          {contentBlocks?.map((block, index) => "paragraph" in block
            ? <p key={`paragraph-${index}`}>{renderLinkedText(block.paragraph)}</p>
            : <ul key={`list-${index}`}>{block.list.map((item) => <li key={item}>{renderLinkedText(item)}</li>)}</ul>)}
        </div>
        {event.registrationUrl && (
          <p className="mt-8">
          <a href={event.registrationUrl} target="_blank" rel="noreferrer" className="inline-flex rounded-sm bg-signal px-5 py-3 text-sm font-semibold text-black underline-offset-4 hover:underline">{t("РЕГИСТРАЦИЈА")}</a>
          </p>
        )}
        <div className="mt-10 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-black">
            <thead>
              <tr className="bg-signal text-black">
                <th scope="col" className="border border-signal-strong px-4 py-3 font-semibold">{t("Време одржавања")}</th>
                <th scope="col" className="border border-signal-strong px-4 py-3 font-semibold">{t("Место одржавања")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-signal/50 bg-signal/20 px-4 py-4 align-top text-black">
                  <p className="flex items-start gap-2"><Clock className="mt-0.5 size-4 shrink-0 text-black" /><span>{translation?.time ?? event.time}</span></p>
                  <p className="mt-2">{translation?.dateLabel ?? event.dateLabel}</p>
                </td>
                <td className="border border-slate-200 px-4 py-4 align-top text-black">
                  <p className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-black" /><span className="whitespace-pre-line">{translation?.location ?? t(event.location)}</span></p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {event.mapEmbedUrl && (
          <section className="mt-6">
            <iframe title={`${t("Мапа локације:")} ${title}`} src={event.mapEmbedUrl} className="h-[420px] w-full border md:h-[520px]" loading="lazy" />
          </section>
        )}
        {event.resourceLinks && (
          <ul className="mt-6 space-y-2 text-sm">
            {event.resourceLinks.map((link) => (
              <li key={link.href}><a className="text-navy underline underline-offset-4" href={link.href}>{t(link.label)}</a></li>
            ))}
          </ul>
        )}
        {event.agenda && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">{t("Агенда")}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm text-black">
                <thead>
                  <tr className="bg-signal text-black">
                    <th scope="col" className="w-40 border border-signal-strong px-4 py-3 font-semibold">{t("Време")}</th>
                    <th scope="col" className="border border-signal-strong px-4 py-3 font-semibold">{t("Агенда")}</th>
                  </tr>
                </thead>
                <tbody>
                  {event.agenda.map((item, index) => (
                    <tr key={`${item.time}-${item.title}`}>
                      {item.section ? (
                        <th scope="rowgroup" colSpan={2} className="border border-navy bg-navy px-4 py-3 text-left font-semibold text-white">{t(item.title)}</th>
                      ) : <>
                        <td className="whitespace-nowrap border border-signal/50 bg-signal/20 px-4 py-3 align-top font-semibold text-navy">{item.time}</td>
                        <td className="border border-slate-200 bg-white px-4 py-3 text-body">{renderLinkedText(translation?.agenda?.[index]?.title ?? t(item.title))}</td>
                      </>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </article>
    </>
  );
}
