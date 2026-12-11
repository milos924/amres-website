import type { SidebarGroup } from "@/components/site/SidebarLayout";
import type { NavLink } from "@/data/navigation";

export const institutionSecurityLinks: NavLink[] = [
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

export const institutionCatalogLinks: NavLink[] = [
  { label: { sr: "Услуге за институције", en: "Services for institutions" }, href: { to: "/usluge-za-institucije" } },
  { label: { sr: "Услуге за крајње кориснике", en: "Services for end users" }, href: { to: "/usluge-za-krajnje-korisnike" } },
];

export const institutionServiceSidebar: SidebarGroup[] = [
  { title: "Сигурност", links: institutionSecurityLinks },
  { title: "Каталози", links: institutionCatalogLinks },
];

export const iamresFederationLinks: NavLink[] = [
  { label: { sr: "иАМРЕС начин рада", en: "How iAMRES works" }, href: { service: "iamres-nacin-rada" } },
  { label: { sr: "Даваоци идентитета", en: "Identity Providers" }, href: { to: "/institucije/iamres-federacija-identiteta/davaoci-identiteta" } },
  { label: { sr: "Листа корисника и сервиса", en: "List of users and services" }, href: { to: "/institucije/iamres-federacija-identiteta/lista-korisnika-i-servisa" } },
  { label: { sr: "Речник појмова", en: "Glossary" }, href: { service: "iamres-recnik" } },
];

export const videoConferenceLinks: NavLink[] = [
  { label: { sr: "GDS", en: "GDS" }, href: { service: "gds" } },
  { label: { sr: "Gatekeeper", en: "Gatekeeper" }, href: { service: "gatekeeper" } },
  { label: { sr: "Multipoint видео-конференције", en: "Multipoint videoconferencing" }, href: { service: "multipoint-video-konferencije" } },
];
