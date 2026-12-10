import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { WebProxyNavigation } from "@/components/site/WebProxyNavigation";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/institucije/veb-proksi")({
  component: WebProxyPage,
});

function WebProxyPage() {
  const { lang } = useLang();
  const english = lang === "en";
  return (
    <>
      <PageHeader
        eyebrow={english ? "Institutions · Services" : "Институције · Услуге"}
        title={english ? "Web proxy" : "Веб-прокси"}
        intro={english
          ? "AMRES web proxy helps protect users and provides controlled access to web content when using the AMRES network."
          : "АМРЕС веб-прокси помаже у заштити корисника и обезбеђује контролисан приступ веб-садржају приликом коришћења АМРЕС мреже."}
        crumbs={[{ label: english ? "Institutions" : "Институције" }, { label: english ? "Web proxy" : "Веб-прокси" }]}
      />
      <div className="container-site grid gap-8 py-14 md:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-20">
        <article className="prose-amres min-w-0 w-full max-w-none">
          <h2>{english ? "AMRES web proxy" : "АМРЕС веб-прокси"}</h2>
          <p>{english
            ? "AMRES user institutions use proxy devices to access the Internet. Web traffic passes through the AMRES network, where security controls help protect users from malicious and inappropriate content."
            : "АМРЕС корисници приступају Интернету преко прокси уређаја. Веб-саобраћај пролази кроз АМРЕС мрежу, где безбедносне контроле помажу у заштити корисника од малициозног и неприкладног садржаја."}</p>
          <p>{english
            ? "Use the links in the menu to learn how the proxy devices work and how AMRES web filtering is provided."
            : "У менију са десне стране можете сазнати како раде прокси уређаји и како се спроводи АМРЕС услуга веб-филтрирања."}</p>
        </article>
        <div className="min-w-0"><WebProxyNavigation /></div>
      </div>
    </>
  );
}
