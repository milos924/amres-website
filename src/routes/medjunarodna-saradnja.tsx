import { createFileRoute } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { pageMeta } from "@/lib/seo";
import { internationalProjects } from "@/data/international";
import { englishInternational } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/medjunarodna-saradnja")({
  head: () => ({ meta: pageMeta("Међународна сарадња и пројекти", "АМРЕС у мрежи GÉANT, eduGAIN, eduroam и регионалним пројектима SEEREN, SEEFIRE и SEELIGHT.") }),
  component: Page,
});

function Page() {
  const { lang } = useLang();
  return (
    <AmresPage title="Међународна сарадња и пројекти" intro="Међународни пројекти и сарадња АМРЕС-а у развоју академских мрежа.">
      <ol className="grid max-w-5xl gap-8">
        {internationalProjects.map((project) => {
          const translated = lang === "en" ? englishInternational[project.name] : undefined;
          const body = translated?.body ?? project.body;
          return (
          <li key={project.name} className="overflow-hidden border bg-background">
            <div className="grid gap-6 p-5 md:grid-cols-[15rem_minmax(0,1fr)] md:p-7">
              <div className="flex min-h-36 items-center justify-center border bg-mist p-5 md:min-h-48">
                <img src={project.image} alt={project.imageAlt} loading="lazy" className="max-h-40 w-full object-contain md:max-h-48" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h2 className="text-xl font-semibold text-foreground">{translated?.name ?? project.name}</h2>
                  <span className="rounded-sm bg-mist px-2.5 py-1 font-mono text-xs font-medium text-navy">{project.years}</span>
                </div>
                <div className="mt-4 space-y-3 text-justify text-sm leading-relaxed text-body">
                  {body.map((paragraph, index) => (
                    <p key={index}>
                      {paragraph.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, linkIndex) => {
                        const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
                        return match ? (
                          <a key={linkIndex} href={match[2]} target="_blank" rel="noreferrer" className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">
                            {match[1]}
                          </a>
                        ) : part;
                      })}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </li>
          );
        })}
      </ol>
    </AmresPage>
  );
}
