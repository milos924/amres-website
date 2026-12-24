import { createFileRoute } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { NetworkMap, pointsOfPresence } from "@/components/site/NetworkMap";
import { pageMeta } from "@/lib/seo";
import { geantUrl, infrastructureIntro, infrastructureNetworkSentence, infrastructureParts, infrastructureTechnologies, infrastructureTechnologyIntro } from "@/data/infrastructure";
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
      {!english && <p className="prose-amres mb-8 max-w-5xl text-justify leading-relaxed text-body">{infrastructureNetworkSentence}</p>}
      <div className="prose-amres max-w-5xl space-y-8">
        {infrastructureParts.map((p, index) => {
          const translated = englishInfrastructure.parts[index];
          return (
          <section key={p.title}>
            <h2>{english ? translated?.title ?? p.title : p.title}</h2>
            <p className="text-justify">{english ? translated?.text ?? p.text : p.text}</p>
            {p.cities && (
              <p className="text-justify">{[...p.cities].sort((a, b) => a.localeCompare(b, "sr")).map((city) => english ? serbianLatin(city) : city).join(", ")}.</p>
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
                  <span className="mt-2 h-[4px] w-10 shrink-0" style={{ backgroundImage: "repeating-linear-gradient(to right, var(--signal-strong) 0 6px, transparent 6px 14px)" }} />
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
            const text = english ? translated?.text ?? item.text : item.text;
            const formattedText = text.split(/(\*[^*]+\*)/g).map((part, partIndex) =>
              part.startsWith("*") && part.endsWith("*")
                ? <em key={partIndex}>{part.slice(1, -1)}</em>
                : part,
            );
            return <li key={item.title} className="text-justify"><strong>{english ? translated?.title ?? item.title : item.title}</strong> {formattedText}</li>;
          })}
        </ul>
      </div>
    </AmresPage>
  );
}
