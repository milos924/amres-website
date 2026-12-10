import { createFileRoute, Outlet } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { SectionSideNav } from "@/components/site/SectionSideNav";
import { SidebarLayout, type SidebarGroup } from "@/components/site/SidebarLayout";
import type { NavLink } from "@/data/navigation";
import { useLang } from "@/lib/i18n";

const securityLinks: NavLink[] = [
  { label: { sr: "VPN", en: "VPN" }, href: { service: "vpn" } },
  { label: { sr: "CSIRT", en: "CSIRT" }, href: { to: "/institucije/csirt" } },
  { label: { sr: "Дигитални сертификати", en: "Digital certificates" }, href: { to: "/institucije/digitalni-sertifikati" } },
  { label: { sr: "иАМРЕС Федерација идентитета", en: "iAMRES Identity Federation" }, href: { to: "/institucije/iamres-federacija-identiteta" } },
  { label: { sr: "Клијентски сертификати", en: "Client certificates" }, href: { service: "klijentski-sertifikati" } },
  { label: { sr: "Филтрирање саобраћаја", en: "Traffic filtering" }, href: { service: "filtriranje-saobracaja" } },
  { label: { sr: "VPN услуга", en: "VPN service" }, href: { service: "vpn-krajnji-korisnici" } },
  { label: { sr: "Metadata Registration Practice Statement", en: "Metadata Registration Practice Statement" }, href: { service: "iamres-mrps" } },
  { label: { sr: "иАМРЕС начин рада", en: "How iAMRES works" }, href: { service: "iamres-nacin-rada" } },
  { label: { sr: "Речник појмова коришћених у иАМРЕС", en: "iAMRES glossary" }, href: { service: "iamres-recnik" } },
];

const certificateLinks: NavLink[] = [
  { label: { sr: "Пријава на TCS сервис", en: "TCS service registration" }, href: { to: "/institucije/digitalni-sertifikati/prijava-tcs-servis" } },
  { label: { sr: "Централни портал TCS", en: "TCS central portal" }, href: { to: "/institucije/digitalni-sertifikati/centralni-portal-tcs" } },
  { label: { sr: "Како прибавити сертификат", en: "How to obtain a certificate" }, href: { to: "/institucije/digitalni-sertifikati/kako-pribaviti-sertifikat" } },
  { label: { sr: "Репозиторијум", en: "Repository" }, href: { to: "/institucije/digitalni-sertifikati/repozitorijum" } },
];

const catalogLinks: NavLink[] = [
  { label: { sr: "Услуге за институције", en: "Services for institutions" }, href: { to: "/usluge-za-institucije" } },
  { label: { sr: "Услуге за крајње кориснике", en: "Services for end users" }, href: { to: "/usluge-za-krajnje-korisnike" } },
];

const sidebarGroups: SidebarGroup[] = [
  { title: "Сигурност", links: securityLinks },
  { title: "Каталози", links: catalogLinks },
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
        groups={sidebarGroups}
        layoutClassName="container-site grid gap-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)_17rem] lg:gap-6 lg:py-20"
        rightAside={<SectionSideNav title={{ sr: "Дигитални сертификати", en: "Digital certificates" }} links={certificateLinks} />}
      >
        <article className="prose-amres min-w-0 w-full max-w-none"><Outlet /></article>
      </SidebarLayout>
    </>
  );
}
