import { createFileRoute } from "@tanstack/react-router";

import { KobsonContentPage } from "@/components/site/KobsonContentPage";
import { kobsonContent, kobsonContentEn } from "@/data/kobson";
import { pageMeta } from "@/lib/seo";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/kobson")({
  head: () => ({ meta: pageMeta(kobsonContent.title, kobsonContent.paragraphs[0]) }),
  component: InstitutionKobsonPage,
});

function InstitutionKobsonPage() {
  const { lang } = useLang();
  return <KobsonContentPage content={lang === "en" ? kobsonContentEn : kobsonContent} />;
}
