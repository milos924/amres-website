import { createFileRoute, Link } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { aboutAmres } from "@/data/about";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/o-nama")({
  head: () => ({ meta: pageMeta(aboutAmres.title, aboutAmres.intro) }),
  component: Page,
});

function Page() {
  return (
    <AmresPage title={aboutAmres.title}>
      <div className="prose-amres max-w-3xl">
        <p>
          {aboutAmres.intro}
        </p>
        <p>
          <Link to="/hronologija">{aboutAmres.history.linkLabel}</Link> {aboutAmres.history.text}
        </p>
        <p>
          <Link to="/infrastruktura">{aboutAmres.infrastructure.linkLabel}</Link> {aboutAmres.infrastructure.text}
        </p>
        <h2>Услуге</h2>
        <p>
          {aboutAmres.services} <Link to="/usluge-za-institucije">{aboutAmres.institutionServices}</Link> и <Link to="/usluge-za-krajnje-korisnike">{aboutAmres.endUserServices}</Link>.
        </p>
      </div>
    </AmresPage>
  );
}
