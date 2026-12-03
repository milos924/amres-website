import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/site/PageHeader";
import { buildIcs, isUpcoming, type AmresEvent } from "@/data/events";
import { dayMonthShort, dayMonthShortEn } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { useContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { englishEvents } from "@/data/locales/en";

export const Route = createFileRoute("/dogadjaji")({
  head: () => ({ meta: pageMeta("Догађаји", "Конференције, радионице и вебинари АМРЕС-а за академску заједницу.") }),
  component: Page,
});

function download(e: AmresEvent) {
  const blob = new Blob([buildIcs(e)], { type: "text/calendar" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${e.slug}.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function EventSummary({ event }: { event: AmresEvent }) {
  const { lang, t } = useLang();
  const translation = lang === "en" ? englishEvents[event.slug] : undefined;
  const content = (
    <>
      <p className="eyebrow text-signal-strong">{t(event.type)}</p>
      <h2 className="mt-1 text-lg font-semibold text-navy underline-offset-4 group-hover:underline">{translation?.title ?? t(event.title)}</h2>
      <p className="mt-2 text-sm text-body">{translation?.description ?? t(event.description)}</p>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><Clock className="size-3.5" />{translation?.dateLabel ?? event.dateLabel} · {translation?.time ?? event.time}</span>
        <span className="flex items-center gap-1.5"><MapPin className="size-3.5" />{translation?.location ?? t(event.location)}</span>
      </p>
    </>
  );

  return event.externalUrl ? (
    <a href={event.externalUrl} className="group block">{content}</a>
  ) : (
    <Link to="/dogadjaji/$slug" params={{ slug: event.slug }} className="group block">{content}</Link>
  );
}

function Page() {
  const [tab, setTab] = useState<"next" | "past">("past");
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { lang, t } = useLang();
  const { events } = useContent();
  if (pathname !== "/dogadjaji" && pathname !== "/dogadjaji/") return <Outlet />;
  const today = new Date().toISOString().slice(0, 10);
  const list = events
    .filter((e) => (tab === "next" ? isUpcoming(e, today) : !isUpcoming(e, today)))
    .sort((a, b) => (tab === "next" ? a.start.localeCompare(b.start) : b.start.localeCompare(a.start)));

  return (
    <>
      <PageHeader eyebrow={t("Догађаји")} title={t("Догађаји")} intro={t("Конференције, радионице и вебинари за АМРЕС кориснике.")} crumbs={[{ label: t("Догађаји") }]} />
      <div className="container-site py-14">
        <div role="tablist" className="flex gap-2 border-b pb-5">
          {([["next", "Предстојећи"], ["past", "Протекли"]] as const).map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cn("rounded-sm border px-4 py-2 text-sm font-medium", tab === id ? "border-navy bg-navy text-primary-foreground" : "text-body")}>
              {t(label)}
            </button>
          ))}
        </div>
        <ul className="mt-8 divide-y border">
          {list.map((e) => {
            const d = lang === "en" ? dayMonthShortEn(e.start) : dayMonthShort(e.start);
            return (
              <li key={e.slug} className="grid gap-6 p-6 md:grid-cols-[6rem_1fr_auto] md:items-center">
                <div className="text-center md:border-r md:pr-6">
                  <p className="text-3xl font-semibold text-navy">{d.day}</p>
                  <p className="eyebrow text-muted-foreground">{d.month}</p>
                </div>
                <div><EventSummary event={e} /></div>
                {tab === "next" && (
                  <button onClick={() => download(e)} className="inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-sm font-semibold text-navy hover:border-navy">
                    <CalendarPlus className="size-4" /> {t("Додај у календар")}
                  </button>
                )}
              </li>
            );
          })}
          {list.length === 0 && <li className="p-6 text-body">{t("Нема догађаја.")}</li>}
        </ul>
      </div>
    </>
  );
}
