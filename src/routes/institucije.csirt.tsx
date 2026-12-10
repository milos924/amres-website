import { createFileRoute, Outlet } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { SectionSideNav } from "@/components/site/SectionSideNav";
import { useLang } from "@/lib/i18n";

const csirtPages = [
  { label: { sr: "CSIRT сервиси", en: "CSIRT services" }, href: { to: "/institucije/csirt/servisi" } },
  { label: { sr: "Пријава безбедносних инцидената", en: "Reporting security incidents" }, href: { to: "/institucije/csirt/prijava-bezbednosnih-incidenata" } },
  { label: { sr: "CSIRT документи", en: "CSIRT documents" }, href: { to: "/institucije/csirt/dokumenti" } },
] as const;

export const Route = createFileRoute("/institucije/csirt")({ component: CsirtLayout });

function CsirtLayout() {
  const { lang } = useLang();
  const english = lang === "en";
  return (
    <>
      <PageHeader
        eyebrow={english ? "Institutions · Security" : "Институције · Безбедност"}
        title="CSIRT"
        intro={english
          ? "The AMRES Computer Security Incident Response Team responds to incidents affecting the security of ICT infrastructure and systems."
          : "CSIRT (Computer Security Incident Response Team) је служба чији је главни задатак да реагује на инциденте везане за безбедност ИКТ инфраструктуре и система."}
        crumbs={[{ label: english ? "Institutions" : "Институције" }, { label: "CSIRT" }]}
      />
      <div className="container-site grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-20">
        <article className="order-1 min-w-0 prose-amres max-w-3xl"><Outlet /></article>
        <div className="order-2"><SectionSideNav title={{ sr: "CSIRT", en: "CSIRT" }} links={csirtPages} /></div>
      </div>
    </>
  );
}
