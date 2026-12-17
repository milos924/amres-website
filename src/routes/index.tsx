import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, Cable, Globe2, Landmark, Network, Wifi } from "lucide-react";

import { Counter } from "@/components/site/Counter";
import { NetworkMap } from "@/components/site/NetworkMap";
import { NewsCard } from "@/components/site/NewsCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { featuredServices } from "@/data/services";
import { englishHomeInfraPoints, englishHomePlatforms, englishHomeStats, englishServices } from "@/data/locales/en";
import { homeCopy, homeCopyEn, infraPoints, platforms, stats } from "@/data/homepage";
import { useLang } from "@/lib/i18n";
import { useContent } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: homeCopy.meta.title },
      {
        name: "description",
        content:
          homeCopy.meta.description,
      },
      { property: "og:title", content: homeCopy.meta.title },
      {
        property: "og:description",
        content: homeCopy.meta.socialDescription,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { lang, t } = useLang();
  const copy = lang === "en" ? homeCopyEn : homeCopy;
  const content = useContent();
  const currentNews = content.news.filter((item) => item.slug !== "ministar-ristic-posetio-amres");
  const eventCategory = currentNews.find((item) => item.slug === "amres-domacin-treninga-sse2018")?.category;
  const latestEvent = currentNews
    .filter((item) => item.category === eventCategory)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  const latest = [
    ...currentNews
      .filter((item) => item !== latestEvent)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, latestEvent ? 2 : 3),
    ...(latestEvent ? [latestEvent] : []),
  ].sort((a, b) => b.date.localeCompare(a.date));
  const homeStats = lang === "en" ? stats.map((item, i) => ({ ...item, ...englishHomeStats[i] })) : stats;
  const homeInfraPoints = lang === "en" ? infraPoints.map((item, i) => ({ ...item, ...englishHomeInfraPoints[i] })) : infraPoints;
  const homePlatforms = lang === "en" ? platforms.map((item) => ({ ...item, ...englishHomePlatforms[item.domain] })) : platforms;
  const featuredSlugs = featuredServices.map((service) => service.slug);
  const homeServices = featuredSlugs
    .map((slug) => content.services.find((item) => item.slug === slug))
    .filter((service) => service !== undefined);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero text-ink-foreground">
        <div className="pointer-events-none absolute inset-0 grid-lines [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]" />
        <div className="container-site relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div className="animate-rise">
            <p className="eyebrow flex items-center gap-3 text-signal">
              <span className="h-px w-8 bg-signal" />
              {copy.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-foreground sm:text-5xl lg:text-[3.6rem]">
              {copy.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              {copy.hero.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="signal" size="xl">
                <Link to="/usluge-za-institucije">
                  {copy.hero.servicesLink} <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="xl">
                <Link to="/o-nama">{copy.hero.aboutLink}</Link>
              </Button>
            </div>
            <dl className="mt-14 grid max-w-lg grid-cols-3 border-t border-ink-line pt-6">
              {copy.hero.metrics.map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-2xl font-semibold text-ink-foreground">{v}</dd>
                  <dd className="mt-1 text-xs text-ink-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-sm border border-ink-line" aria-hidden="true" />
            <NetworkMap variant="dark" labels="hubs" compactFlowMarks className="relative" title={copy.hero.mapTitle} />
            <p className="relative mt-3 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-ink-muted">
              <span className="size-1.5 rounded-full bg-signal" /> {copy.hero.mapCaption}
            </p>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-20 md:py-24" aria-labelledby="aktuelno">
        <div className="container-site">
          <SectionHeading
            index="01"
            eyebrow={copy.news.eyebrow}
            title={copy.news.title}
            text={copy.news.description}
            action={
              <Link to="/vesti" className="group inline-flex items-center gap-2 text-sm font-semibold text-navy">
                {copy.news.action}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            }
          />
          <h2 id="aktuelno" className="sr-only">Актуелно</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {latest.map((n, i) => (
              <NewsCard key={n.slug} item={n} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-y bg-mist py-20 md:py-24">
        <div className="container-site">
          <SectionHeading
            index="02"
            eyebrow={copy.services.eyebrow}
            title={copy.services.title}
            text={copy.services.description}
            action={
              <Link to="/usluge-za-institucije" className="group inline-flex items-center gap-2 text-sm font-semibold text-navy">
                {copy.services.action}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            }
          />
          <ul className="mt-12 grid gap-px overflow-hidden border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((s, i) => {
              const Icon = s.icon;
              const inner = (
                <>
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-sm border bg-mist text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-primary-foreground">
                      <Icon className="size-[22px]" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-7 text-lg font-semibold text-foreground">{lang === "en" ? englishServices[s.slug]?.title ?? t(s.title) : s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{lang === "en" ? englishServices[s.slug]?.short ?? t(s.short) : s.short}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy">
                    {copy.services.moreInfo}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </>
              );
              const cls =
                "group relative flex h-full flex-col bg-background p-7 transition-colors hover:bg-background before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:origin-left before:scale-x-0 before:bg-signal before:transition-transform hover:before:scale-x-100";
              return (
                <li key={s.slug}>
                  {s.slug === "infrastruktura" ? (
                    <Link to="/infrastruktura" className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <Link to="/usluge/$slug" params={{ slug: s.slug }} className={cls}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* INFRASTRUCTURE */}
      <section className="py-20 md:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              index="03"
              eyebrow={copy.infrastructure.eyebrow}
              title={copy.infrastructure.title}
              text={copy.infrastructure.description}
            />
            <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {homeInfraPoints.map((p) => (
                <li key={p.title} className="border-t pt-5">
                  <p.icon className="size-5 text-signal-strong" strokeWidth={1.7} />
                  <h3 className="mt-3 text-[0.98rem] font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{p.text}</p>
                </li>
              ))}
            </ul>
            <Button asChild variant="navy" size="xl" className="mt-10">
              <Link to="/infrastruktura">
                {copy.infrastructure.action} <ArrowRight />
              </Link>
            </Button>
          </div>
          <figure className="relative border bg-mist p-6 md:p-8">
            <div className="flex items-center justify-between border-b pb-4">
              <p className="eyebrow text-navy">{copy.infrastructure.mapTitle}</p>
              <p className="font-mono text-xs text-muted-foreground">{copy.infrastructure.accessPoints}</p>
            </div>
            <NetworkMap variant="light" labels="all" className="mt-4" />
            <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-xs text-body">
              <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-signal-strong" /> {copy.infrastructure.legend[0]}</span>
              <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-navy" /> {copy.infrastructure.legend[1]}</span>
              <span className="flex items-center gap-2"><span className="h-px w-5 bg-navy/40" /> {copy.infrastructure.legend[2]}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* STATS */}
      <section className="relative overflow-hidden bg-ink py-20 text-ink-foreground" aria-labelledby="statistika">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
        <div className="container-site relative">
          <p id="statistika" className="eyebrow flex items-center gap-3 text-signal">
            <span className="text-ink-muted">04</span>
            <span className="h-px w-8 bg-signal" />
            {copy.statistics.title}
          </p>
          <dl className="mt-12 grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {homeStats.map((s, i) => (
              <div key={s.label} className={i > 0 ? "lg:border-l lg:border-ink-line lg:pl-8" : "lg:pr-8"}>
                <dd className="text-4xl font-semibold tracking-tight text-ink-foreground md:text-[2.6rem]">
                  <Counter value={s.value} />
                </dd>
                <dt className="mt-3 text-sm font-semibold text-ink-foreground">{s.label}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-muted">{s.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="py-20 md:py-24">
        <div className="container-site">
          <SectionHeading
            index="05"
            eyebrow={copy.platforms.eyebrow}
            title={copy.platforms.title}
            text={copy.platforms.description}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {homePlatforms.map((p, i) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  "group relative flex flex-col overflow-hidden p-8 transition-transform hover:-translate-y-1 " +
                  (i === 0 ? "bg-navy text-primary-foreground" : i === 1 ? "bg-ink text-ink-foreground" : "border bg-mist")
                }
              >
                {i < 2 && <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />}
                <div className="relative flex items-center justify-between">
                  <p.icon className={"size-7 " + (i < 2 ? "text-signal" : "text-navy")} strokeWidth={1.5} />
                  <ArrowUpRight className={"size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 " + (i < 2 ? "text-ink-muted" : "text-muted-foreground")} />
                </div>
                <h3 className={"relative mt-10 text-2xl font-semibold " + (i < 2 ? "text-ink-foreground" : "")}>{p.name}</h3>
                <p className={"relative mt-3 text-sm leading-relaxed " + (i < 2 ? "text-ink-muted" : "text-body")}>{p.text}</p>
                <span className={"relative mt-auto pt-8 font-mono text-xs " + (i < 2 ? "text-signal" : "text-navy")}>
                  {p.cta} ↗
                </span>
                <span className="sr-only">{copy.platforms.openWindow.replace("{domain}", p.domain)}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="border-t bg-background py-16">
        <div className="container-site">
          <h2 className="eyebrow text-center text-muted-foreground">{copy.partners.title}</h2>
          <div className="mx-auto mt-10 grid max-w-3xl gap-px border bg-border sm:grid-cols-2">
            <a
              href="https://mit.gov.rs/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-4 bg-background px-8 py-10 grayscale transition hover:grayscale-0"
              aria-label={copy.partners.government}
            >
              <Landmark className="size-10 text-navy" strokeWidth={1.3} />
              <span className="text-left leading-tight">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{copy.partners.country}</span>
                <span className="mt-1 block text-sm font-semibold text-foreground">Министарство информисања<br />и телекомуникација</span>
              </span>
            </a>
            <a
              href="https://geant.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-background px-8 py-10 grayscale transition hover:grayscale-0"
              aria-label="GÉANT"
            >
              <svg viewBox="0 0 40 40" className="size-10" aria-hidden="true">
                <circle cx="20" cy="20" r="17" fill="none" className="stroke-signal-strong" strokeWidth="2" />
                <path d="M8 24 C 16 10, 26 10, 33 18" fill="none" className="stroke-navy" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              <span className="text-3xl font-bold tracking-tight text-navy">GÉANT</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}




