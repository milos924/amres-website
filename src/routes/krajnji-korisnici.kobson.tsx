import { createFileRoute } from "@tanstack/react-router";

import { KobsonContentPage } from "@/components/site/KobsonContentPage";
import { kobsonEndUserContent, kobsonEndUserContentEn } from "@/data/kobson";
import { pageMeta } from "@/lib/seo";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/krajnji-korisnici/kobson")({
  head: () => ({ meta: pageMeta(kobsonEndUserContent.title, kobsonEndUserContent.paragraphs[0]) }),
  component: EndUserKobsonPage,
});

function EndUserKobsonPage() {
  const { lang } = useLang();
  return <KobsonContentPage content={lang === "en" ? kobsonEndUserContentEn : kobsonEndUserContent} endUser />;
}
