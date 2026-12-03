import { createFileRoute } from "@tanstack/react-router";

import { SimplePage } from "@/components/site/ContentPage";
import { privacyPolicy } from "@/data/legal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/politika-privatnosti")({
  head: () => ({ meta: pageMeta(privacyPolicy.title, privacyPolicy.description) }),
  component: () => (
    <SimplePage title={privacyPolicy.title}>
      <div className="prose-amres max-w-3xl">
        {privacyPolicy.body.map((block, index) => "heading" in block
          ? <h2 key={index}>{block.heading}</h2>
          : <p key={index}>{block.paragraph}</p>)}
      </div>
    </SimplePage>
  ),
});
