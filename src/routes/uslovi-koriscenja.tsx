import { createFileRoute } from "@tanstack/react-router";

import { SimplePage } from "@/components/site/ContentPage";
import { termsOfUse } from "@/data/legal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/uslovi-koriscenja")({
  head: () => ({ meta: pageMeta(termsOfUse.title, termsOfUse.description) }),
  component: () => (
    <SimplePage title={termsOfUse.title}>
      <div className="prose-amres max-w-3xl">
        {termsOfUse.body.map((block, index) => "heading" in block
          ? <h2 key={index}>{block.heading}</h2>
          : <p key={index}>{block.paragraph}</p>)}
      </div>
    </SimplePage>
  ),
});
