import type { L } from "@/lib/i18n";

export type StaticPath =
  | "/"
  | "/o-nama"
  | "/hronologija"
  | "/organizacija"
  | "/infrastruktura"
  | "/medjunarodna-saradnja"
  | "/dokumenti"
  | "/nabavke"
  | "/usluge-za-institucije"
  | "/usluge-za-krajnje-korisnike"
  | "/dogadjaji"
  | "/vesti"
  | "/kontakt"
  | "/politika-privatnosti"
  | "/uslovi-koriscenja"
  | "/institucije/iamres-federacija-identiteta"
  | "/institucije/iamres-federacija-identiteta/davaoci-identiteta"
  | "/institucije/iamres-federacija-identiteta/lista-korisnika-i-servisa"
  | "/institucije/digitalni-sertifikati"
  | "/institucije/digitalni-sertifikati/prijava-tcs-servis"
  | "/institucije/digitalni-sertifikati/centralni-portal-tcs"
  | "/institucije/digitalni-sertifikati/kako-pribaviti-sertifikat"
  | "/institucije/digitalni-sertifikati/repozitorijum"
  | "/institucije/veb-proksi"
  | "/institucije/kobson"
  | "/krajnji-korisnici/kobson"
  | "/institucije/csirt"
  | "/institucije/csirt/servisi"
  | "/institucije/csirt/prijava-bezbednosnih-incidenata"
  | "/institucije/csirt/dokumenti"
  | "/mapa-sajta";

export type Href =
  | { to: StaticPath; hash?: string }
  | { service: string }
  | { info: string }
  | { news: string }
  | { external: string };

export type NavLink = { label: L; href: Href; children?: NavLink[] };
export type MegaColumn = { title: L; links: NavLink[] };
export type NavItem = {
  id: string;
  label: L;
  href?: Href;
  columns?: MegaColumn[];
  intro?: { title: L; text: L; href: Href; cta: L };
};

const svc = (sr: string, en: string, slug: string): NavLink => ({ label: { sr, en }, href: { service: slug } });
const page = (sr: string, en: string, to: StaticPath): NavLink => ({ label: { sr, en }, href: { to } });
const info = (sr: string, en: string, slug: string): NavLink => ({ label: { sr, en }, href: { info: slug } });

export const amresLinks: NavLink[] = [
  page("О нама", "About us", "/o-nama"),
  page("Хронологија развоја", "History", "/hronologija"),
  page("Организација", "Organisation", "/organizacija"),
  page("АМРЕС инфраструктура", "AMRES infrastructure", "/infrastruktura"),
  page("Међународна сарадња и пројекти", "International cooperation", "/medjunarodna-saradnja"),
];
export const amresExtraLinks: NavLink[] = [
  page("Документи", "Documents", "/dokumenti"),
  page("Набавке", "Procurement", "/nabavke"),
];

export const institutionColumns: MegaColumn[] = [
  {
    title: { sr: "Опште информације", en: "General information" },
    links: [
      page("Услуге за институције", "Services for institutions", "/usluge-za-institucije"),
      info("Списак АМРЕС корисника", "AMRES member directory", "spisak-amres-korisnika"),
      info("Како постати АМРЕС корисник?", "How to join AMRES", "kako-postati-korisnik"),
      info("Права и обавезе", "Rights and obligations", "prava-i-obaveze"),
      info("Особе за контакт са АМРЕС", "Contact persons", "kontakt-osobe"),
      info("Филтрирање саобраћаја", "Traffic filtering", "filtriranje-saobracaja"),
      svc("Helpdesk", "Helpdesk", "helpdesk"),
    ],
  },
  {
    title: { sr: "Инфраструктура и Интернет приступ", en: "Infrastructure & Internet access" },
    links: [
      svc("Повезивање на АМРЕС инфраструктуру", "Connecting to AMRES", "povezivanje"),
      {
        label: { sr: "Веб-прокси", en: "Web proxy" },
        href: { to: "/institucije/veb-proksi" },
        children: [
          info("Начин рада АМРЕС прокси уређаја", "How AMRES proxy devices work", "nacin-rada-amres-proksi-uredjaja"),
          svc("Услуга веб-филтрирања", "Web filtering service", "filtriranje-saobracaja"),
        ],
      },
      svc("DNS hosting", "DNS hosting", "dns-hosting"),
      svc("Регистрација домена", "Domain registration", "registracija-domena"),
      svc("eduroam", "eduroam", "eduroam"),
    ],
  },
  {
    title: { sr: "Колаборација и сигурност", en: "Collaboration & security" },
    links: [
      svc("VPN", "VPN", "vpn"),
      {
        label: { sr: "CSIRT", en: "CSIRT" },
        href: { to: "/institucije/csirt" },
        children: [
          page("CSIRT сервиси", "CSIRT services", "/institucije/csirt/servisi"),
          page("Пријава безбедносних инцидената", "Reporting security incidents", "/institucije/csirt/prijava-bezbednosnih-incidenata"),
          page("CSIRT документи", "CSIRT documents", "/institucije/csirt/dokumenti"),
        ],
      },
      {
        label: { sr: "Дигитални сертификати", en: "Digital certificates" },
        href: { to: "/institucije/digitalni-sertifikati" },
        children: [
          page("Пријава на TCS сервис", "TCS service registration", "/institucije/digitalni-sertifikati/prijava-tcs-servis"),
          page("Централни портал TCS", "TCS central portal", "/institucije/digitalni-sertifikati/centralni-portal-tcs"),
          page("Како прибавити сертификат", "How to obtain a certificate", "/institucije/digitalni-sertifikati/kako-pribaviti-sertifikat"),
          page("Репозиторијум", "Repository", "/institucije/digitalni-sertifikati/repozitorijum"),
        ],
      },
      {
        label: { sr: "иАМРЕС Федерација идентитета", en: "iAMRES Identity Federation" },
        href: { to: "/institucije/iamres-federacija-identiteta" },
        children: [
          svc("иАМРЕС начин рада", "How iAMRES works", "iamres-nacin-rada"),
          page("Даваоци идентитета", "Identity Providers", "/institucije/iamres-federacija-identiteta/davaoci-identiteta"),
          page("Листа корисника и сервиса", "List of users and services", "/institucije/iamres-federacija-identiteta/lista-korisnika-i-servisa"),
          svc("Речник појмова", "Glossary", "iamres-recnik"),
        ],
      },
      {
        label: { sr: "Видео-конференције", en: "Videoconferencing" },
        href: { service: "video-konferencije" },
        children: [
          svc("GDS", "GDS", "gds"),
          svc("Gatekeeper", "Gatekeeper", "gatekeeper"),
          svc("Multipoint видео-конференције", "Multipoint videoconferencing", "multipoint-video-konferencije"),
        ],
      },
      svc("Форум за администраторе", "Administrators' forum", "forum-za-administratore"),
    ],
  },
  {
    title: { sr: "Остале услуге у АМРЕС мрежи", en: "Other services" },
    links: [
      svc("Медија портал", "Media portal", "medija-portal"),
      svc("eLearning", "eLearning", "elearning"),
      page("КоБСОН", "KoBSON", "/institucije/kobson"),
    ],
  },
];

export const endUserColumns: MegaColumn[] = [
  {
    title: { sr: "Опште информације", en: "General information" },
    links: [
      page("Услуге за крајње кориснике", "Services for end users", "/usluge-za-krajnje-korisnike"),
      info("Права и обавезе", "Rights and obligations", "prava-i-obaveze-korisnika"),
    ],
  },
  {
    title: { sr: "Интернет приступ и сигурност", en: "Internet access & security" },
    links: [
      svc("eduroam", "eduroam", "eduroam-krajnji-korisnici"),
      svc("VPN", "VPN", "vpn-krajnji-korisnici"),
      svc("Веб-прокси", "Web proxy", "veb-proksi-krajnji-korisnici"),
      svc("Клијентски сертификати", "Client certificates", "klijentski-sertifikati"),
    ],
  },
  {
    title: { sr: "Услуге колаборације", en: "Collaboration" },
    links: [
      svc("Веб-конференције", "Web conferencing", "veb-konferencije"),
      svc("Видео-конференције", "Videoconferencing", "video-konferencije"),
      svc("Слање великих фајлова", "Large file transfer", "filesender"),
    ],
  },
  {
    title: { sr: "Остале услуге у АМРЕС мрежи", en: "Other services" },
    links: [
      svc("Медија портал", "Media portal", "medija-portal"),
      svc("eLearning", "eLearning", "elearning-krajnji-korisnici"),
      page("КоБСОН", "KoBSON", "/krajnji-korisnici/kobson"),
    ],
  },
];

export const mainNav: NavItem[] = [
  {
    id: "amres",
    label: { sr: "АМРЕС", en: "AMRES" },
    columns: [
      { title: { sr: "Информације", en: "Information" }, links: amresLinks },
      { title: { sr: "Додатне странице", en: "More" }, links: amresExtraLinks },
    ],
    intro: {
      title: { sr: "Национална истраживачка и образовна мрежа", en: "National research and education network" },
      text: {
        sr: "Јавна информационо-комуникациона установа коју је основала Влада Републике Србије.",
        en: "Public ICT institution founded by the Government of the Republic of Serbia.",
      },
      href: { to: "/o-nama" },
      cta: { sr: "Сазнајте више", en: "Learn more" },
    },
  },
  {
    id: "institucije",
    label: { sr: "Институције", en: "Institutions" },
    columns: institutionColumns,
  },
  {
    id: "krajnji",
    label: { sr: "Крајњи корисници", en: "End users" },
    columns: endUserColumns,
  },
  { id: "dogadjaji", label: { sr: "Догађаји", en: "Events" }, href: { to: "/dogadjaji" } },
  { id: "kontakt", label: { sr: "Контакт", en: "Contact" }, href: { to: "/kontakt" } },
];

export const footerColumns: MegaColumn[] = [
  {
    title: { sr: "АМРЕС", en: "AMRES" },
    links: [
      page("О нама", "About us", "/o-nama"),
      page("Инфраструктура", "Infrastructure", "/infrastruktura"),
      page("Документи", "Documents", "/dokumenti"),
      page("Међународна сарадња и пројекти", "International cooperation", "/medjunarodna-saradnja"),
    ],
  },
  {
    title: { sr: "Корисници", en: "Users" },
    links: [
      info("Како постати АМРЕС корисник?", "How to join AMRES", "kako-postati-korisnik"),
      page("Услуге за АМРЕС кориснике", "Services for AMRES members", "/usluge-za-institucije"),
      svc("Повезивање на АМРЕС инфраструктуру", "Connecting to AMRES", "povezivanje"),
      page("Услуге за крајње кориснике", "Services for end users", "/usluge-za-krajnje-korisnike"),
    ],
  },
];
