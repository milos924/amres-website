import { createFileRoute, Link } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { aboutAmres } from "@/data/about";
import { englishAbout } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/o-nama")({
  head: () => ({ meta: pageMeta(aboutAmres.title, aboutAmres.intro) }),
  component: Page,
});

function Page() {
  const { lang } = useLang();
  const content = lang === "en" ? englishAbout : {
    title: aboutAmres.title,
    intro: aboutAmres.intro,
    historyLabel: aboutAmres.history.linkLabel,
    history: aboutAmres.history.text,
    infrastructureLabel: aboutAmres.infrastructure.linkLabel,
    infrastructure: aboutAmres.infrastructure.text,
    servicesHeading: "Услуге",
    services: aboutAmres.services,
    institutionServices: aboutAmres.institutionServices,
    endUserServices: aboutAmres.endUserServices,
  };
  return (
    <AmresPage title={content.title}>
      <div className="prose-amres max-w-[57.5rem]">
        <p>{content.intro}</p>
        <p>
          <Link to="/hronologija">{content.historyLabel}</Link> {content.history}
        </p>
        <p>
          <Link to="/infrastruktura">{content.infrastructureLabel}</Link> {content.infrastructure}
        </p>
        <h2>{content.servicesHeading}</h2>
        <p>
          {content.services} <Link to="/usluge-za-institucije">{content.institutionServices}</Link> {lang === "en" ? "and" : "и"} <Link to="/usluge-za-krajnje-korisnike">{content.endUserServices}</Link>.
        </p>
      </div>
    </AmresPage>
  );
}
