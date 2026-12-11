import { createFileRoute } from "@tanstack/react-router";

import { SimplePage } from "@/components/site/ContentPage";
import { privacyPolicy } from "@/data/legal";
import { pageMeta } from "@/lib/seo";
import { englishLegal } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/politika-privatnosti")({
  head: () => ({ meta: pageMeta(privacyPolicy.title, privacyPolicy.description) }),
  component: Page,
});

function Page() {
  const { lang } = useLang();
  const content = lang === "en" ? englishLegal.privacy : privacyPolicy;
  return (
    <SimplePage title={content.title}>
      <div className="prose-amres max-w-[57.5rem]">
        {content.body.map((block, index) => "heading" in block
          ? <h2 key={index}>{block.heading}</h2>
          : <p key={index}>{block.paragraph}</p>)}
      </div>
    </SimplePage>
  );
}
