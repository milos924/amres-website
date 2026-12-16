import { createFileRoute } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { NetworkMap, pointsOfPresence } from "@/components/site/NetworkMap";
import { pageMeta } from "@/lib/seo";
import { geantUrl, infrastructureIntro, infrastructureParts, infrastructureTechnologies, infrastructureTechnologyIntro } from "@/data/infrastructure";
import { englishInfrastructure } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";
import { serbianLatin } from "@/lib/serbian";

export const Route = createFileRoute("/infrastruktura")({
  head: () => ({ meta: pageMeta("АМРЕС инфраструктура", infrastructureIntro) }),
  component: Page,
});

function Page() {
  const { lang } = useLang();
  const english = lang === "en";
  return (
    <AmresPage title="АМРЕС инфраструктура">
      <p className="prose-amres mb-8 max-w-5xl text-justify leading-relaxed text-body">
        {english ? englishInfrastructure.intro : <>{infrastructureIntro.split("GÉANT")[0]}<a href={geantUrl} target="_blank" rel="noreferrer" className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">GÉANT</a>{infrastructureIntro.split("GÉANT").slice(1).join("GÉANT")}</>}
      </p>
      <div className="grid max-w-5xl items-start gap-px border bg-border md:grid-cols-3">
        {infrastructureParts.map((p, index) => {
          const translated = englishInfrastructure.parts[index];
          return (
          <section key={p.title} className="h-full bg-background p-6">
            <h2 className="font-semibold">{english ? translated?.title ?? p.title : p.title}</h2>
            <p className="mt-3 text-justify text-sm leading-relaxed text-body">{english ? translated?.text ?? p.text : p.text}</p>
            {p.cities && (
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm leading-snug text-body">
                {[...p.cities].sort((a, b) => a.localeCompare(b, "sr")).map((city) => <li key={city} className="break-words">{english ? serbianLatin(city) : city}</li>)}
              </ul>
            )}
          </section>
          );
        })}
      </div>
      <figure className="mt-12 max-w-5xl overflow-hidden border bg-mist p-5 md:p-8">
        <figcaption className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b pb-5">
          <div>
            <p className="eyebrow text-signal-strong">{english ? englishInfrastructure.topologyEyebrow : "АМРЕС · МРЕЖНА ТОПОЛОГИЈА"}</p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs text-body"><span className="size-2.5 animate-pulse rounded-full bg-signal-strong" /> {english ? englishInfrastructure.activeLinks : "Активне везе"}</span>
        </figcaption>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="mx-auto w-full max-w-[720px]">
            <NetworkMap variant="light" labels="all" fullExtent title={english ? englishInfrastructure.mapTitle : "Динамички приказ АМРЕС мреже и приступних тачака у Србији"} />
          </div>
          <div className="grid content-start gap-3">
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="border bg-background p-4">
                <p className="font-mono text-2xl font-semibold text-navy">{pointsOfPresence}</p>
                <p className="mt-1 text-xs text-muted-foreground">{english ? englishInfrastructure.accessCities : "приступних градова"}</p>
              </div>
              <div className="border bg-background p-4">
                <p className="font-mono text-2xl font-semibold text-navy">100 Gb/s</p>
                <p className="mt-1 text-xs text-muted-foreground">{english ? englishInfrastructure.backboneCapacity : "капацитет кичме мреже"}</p>
              </div>
              <div className="border bg-background p-4">
                <p className="font-mono text-2xl font-semibold text-navy">GÉANT</p>
                <p className="mt-1 text-xs text-muted-foreground">{english ? englishInfrastructure.europeanNetwork : "европска академска мрежа"}</p>
              </div>
            </div>
            <aside className="border bg-background p-4" aria-label={english ? "Link capacity legend" : "Легенда капацитета веза"}>
              <h3 className="mb-4 text-sm font-semibold text-navy">{english ? "Link capacity" : "Капацитет везе"}</h3>
              <ul className="space-y-4 text-xs text-body">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-[5px] w-10 shrink-0" style={{ backgroundImage: "repeating-linear-gradient(to right, var(--signal-strong) 0 20px, transparent 20px 30px)" }} />
                  <strong className="text-navy">400 G</strong>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-[2px] w-10 shrink-0" style={{ backgroundImage: "repeating-linear-gradient(to right, var(--signal-strong) 0 5px, transparent 5px 13px)" }} />
                  <strong className="text-navy">100 G</strong>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-px w-10 shrink-0" style={{ backgroundImage: "repeating-linear-gradient(to right, var(--signal-strong) 0 3px, transparent 3px 9px)" }} />
                  <strong className="text-navy">10 G</strong>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-10 shrink-0 border-t border-navy/40" />
                  <strong className="text-navy">1 G</strong>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </figure>
      <div className="prose-amres mt-10 max-w-5xl">
        <h2>{english ? englishInfrastructure.technologyHeading : "Технологије"}</h2>
        <p className="text-justify">{english ? englishInfrastructure.technologyIntro : infrastructureTechnologyIntro}</p>
        <ul>
          {infrastructureTechnologies.map((item, index) => {
            const translated = englishInfrastructure.technologies[index];
            return <li key={item.title} className="text-justify"><strong>{english ? translated?.title ?? item.title : item.title}</strong> {english ? translated?.text ?? item.text : item.text}</li>;
          })}
        </ul>
      </div>
    </AmresPage>
  );
}
