import { createFileRoute, Outlet } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { SectionSideNav } from "@/components/site/SectionSideNav";
import { SidebarLayout } from "@/components/site/SidebarLayout";
import type { NavLink } from "@/data/navigation";
import { institutionServiceSidebar } from "@/data/institution-service-sidebar";
import { useLang } from "@/lib/i18n";

const certificateLinks: NavLink[] = [
  { label: { sr: "Пријава на TCS сервис", en: "TCS service registration" }, href: { to: "/institucije/digitalni-sertifikati/prijava-tcs-servis" } },
  { label: { sr: "Централни портал TCS", en: "TCS central portal" }, href: { to: "/institucije/digitalni-sertifikati/centralni-portal-tcs" } },
  { label: { sr: "Како прибавити сертификат", en: "How to obtain a certificate" }, href: { to: "/institucije/digitalni-sertifikati/kako-pribaviti-sertifikat" } },
  { label: { sr: "Репозиторијум", en: "Repository" }, href: { to: "/institucije/digitalni-sertifikati/repozitorijum" } },
];

export const Route = createFileRoute("/institucije/digitalni-sertifikati")({ component: DigitalCertificatesLayout });

function DigitalCertificatesLayout() {
  const { lang } = useLang();
  const english = lang === "en";
  return (
    <>
      <PageHeader
        eyebrow={english ? "Institutions · Services" : "Институције · Услуге"}
        title={english ? "Digital certificates" : "Дигитални сертификати"}
        intro={english
          ? "AMRES provides institutions with access to TCS digital certificates for secure online services."
          : "АМРЕС институцијама омогућава коришћење TCS дигиталних сертификата за безбедне онлајн сервисе."}
        crumbs={[{ label: english ? "Institutions" : "Институције" }, { label: english ? "Digital certificates" : "Дигитални сертификати" }]}
      />
      <SidebarLayout
        groups={institutionServiceSidebar}
        layoutClassName="container-site grid gap-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)_15rem] lg:gap-6 lg:py-20"
        rightAside={<SectionSideNav title={{ sr: "Дигитални сертификати", en: "Digital certificates" }} links={certificateLinks} />}
      >
        <article className="prose-amres min-w-0 w-full max-w-[57.5rem]"><Outlet /></article>
      </SidebarLayout>
    </>
  );
}
