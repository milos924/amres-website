import { Building2, Cable, Globe2, Landmark, Network, Wifi } from "lucide-react";

export const homeCopy = {
  meta: {
    title: "АМРЕС – Академска мрежа Републике Србије",
    description: "Поуздана дигитална инфраструктура за образовање, науку и истраживање. eduroam, VPN, дигитални сертификати, иАМРЕС и приступ мрежи GÉANT.",
    socialDescription: "Национална истраживачка и образовна мрежа која повезује академске институције Србије са светом.",
  },
  hero: {
    eyebrow: "Национална истраживачка и образовна мрежа",
    title: "Академска мрежа Републике Србије",
    description: "Поуздана дигитална инфраструктура за образовање, науку и истраживање. Повезујемо академске и научноистраживачке институције са савременим дигиталним сервисима и међународном истраживачком заједницом.",
    servicesLink: "АМРЕС услуге",
    aboutLink: "Сазнајте више о нама",
    metrics: [
      ["50", "градова у мрежи"],
      ["100 Gb/s", "капацитет мреже"],
      ["24/7", "надзор и подршка"],
    ],
    mapTitle: "Апстрактни приказ АМРЕС мреже која повезује градове Србије",
    mapCaption: "Активне приступне тачке · кичма мреже · GÉANT",
  },
  news: {
    eyebrow: "Актуелно",
    title: "Актуелности и обавештења",
    description: "Најновије информације, догађаји и саопштења Академске мреже Републике Србије.",
    action: "Све вести и саопштења",
  },
  services: {
    eyebrow: "АМРЕС сервиси",
    title: "Дигитални сервиси за науку и образовање",
    description: "Специјализовани дигитални сервиси намењени академској, образовној и научној заједници.",
    action: "Каталог услуга",
    moreInfo: "Више информација",
  },
  infrastructure: {
    eyebrow: "Инфраструктура",
    title: "Мрежа која повезује знање",
    description: "АМРЕС представља савремену научноистраживачку и образовну рачунарску мрежу Републике Србије. Обезбеђује поуздану дигиталну инфраструктуру, велики капацитет интернет везе академским институцијама и приступ међународним истраживачким мрежама.",
    action: "Детаљније о инфраструктури",
    mapTitle: "Топологија АМРЕС мреже",
    accessPoints: "50 приступних тачака",
    legend: ["Регионални чвор", "Приступна тачка", "Оптичка веза"],
  },
  statistics: { title: "АМРЕС у бројевима" },
  platforms: {
    eyebrow: "ДИГИТАЛНИ РЕСУРСИ",
    title: "АМРЕС портали и сервиси",
    description: "Једноставан приступ дигиталним сервисима, академским ресурсима и специјализованим порталима.",
    openWindow: "(отвара се у новом прозору, {domain})",
  },
  partners: {
    title: "Национална и међународна сарадња",
    government: "Министарство информисања и телекомуникација Републике Србије",
    country: "Република Србија",
  },
} as const;

export const homeCopyEn = {
  ...homeCopy,
  meta: {
    title: "AMRES – Academic Network of the Republic of Serbia",
    description: "Reliable digital infrastructure for education, science and research. eduroam, VPN, digital certificates, iAMRES and access to the GÉANT network.",
    socialDescription: "The national research and education network connecting Serbia's academic institutions with the world.",
  },
  hero: {
    ...homeCopy.hero,
    eyebrow: "National research and education network",
    title: "Academic Network of the Republic of Serbia",
    description: "Reliable digital infrastructure for education, science and research. We connect academic and research institutions with modern digital services and the international research community.",
    servicesLink: "AMRES services",
    aboutLink: "Learn more about us",
    metrics: [["50", "cities connected"], ["100 Gb/s", "backbone capacity"], ["24/7", "monitoring and support"]],
    mapTitle: "Abstract view of the AMRES network connecting cities across Serbia",
    mapCaption: "Active access points · network backbone · GÉANT",
  },
  news: { eyebrow: "Latest", title: "News and announcements", description: "The latest information, events and announcements from the Academic Network of Serbia.", action: "All news and announcements" },
  services: { eyebrow: "AMRES services", title: "Digital services for science and education", description: "Specialized digital services for the academic, education and research communities.", action: "Service catalogue", moreInfo: "More information" },
  infrastructure: { eyebrow: "Infrastructure", title: "A network that connects knowledge", description: "AMRES is the modern research and education network of the Republic of Serbia. It provides reliable digital infrastructure, high-capacity internet connectivity for academic institutions and access to international research networks.", action: "Explore the infrastructure", mapTitle: "AMRES network topology", accessPoints: "50 access points", legend: ["Regional node", "Access point", "Optical link"] },
  statistics: { title: "AMRES in numbers" },
  platforms: { eyebrow: "Digital resources", title: "AMRES portals and services", description: "Easy access to digital services, academic resources and specialized portals.", openWindow: "(opens in a new window, {domain})" },
  partners: { title: "National and international cooperation", government: "Ministry of Information and Telecommunications of the Republic of Serbia", country: "Republic of Serbia" },
} as const;

export const stats = [
  { value: 2000, label: "АМРЕС корисници", sub: "институције, факултети и школе" },
  { value: 1000000, label: "Крајњи корисници", sub: "студенти, ђаци, наставници, професори, истраживачи" },
  { value: 180, label: "eduroam корисници", sub: "институције у eduroam сервису" },
  { value: 650, label: "Издати сертификати", sub: "дигитални сертификати за безбедан рад" },
  { value: 210, label: "Регистровани домени", sub: "академски домени .ac.rs и .ак.срб" },
];

export const platforms = [
  {
    name: "eduroam",
    text: "Сазнајте најновије информације о eduroam сервису, упутствима за подешавање уређаја и мапи приступних тачака.",
    cta: "Посетите eduroam портал",
    href: "http://www.eduroam.amres.ac.rs/",
    domain: "eduroam.amres.ac.rs",
    icon: Wifi,
  },
  {
    name: "Регистар домена",
    text: "Региструјте и управљајте званичним академским ac.rs и ак.срб доменима институција.",
    cta: "Посетите Регистар домена",
    href: "https://registar.ac.rs/",
    domain: "registar.ac.rs",
    icon: Globe2,
  },
  {
    name: "АМРЕС CBP",
    text: "Упознајте се са АМРЕС правилима, техничким стандардима, документима и препорукама добре праксе.",
    cta: "Отворите CBP портал",
    href: "http://cbp.rcub.bg.ac.rs/",
    domain: "cbp.rcub.bg.ac.rs",
    icon: Building2,
  },
];

export const infraPoints = [
  {
    icon: Cable,
    title: "Оптичка мрежа високих перформанси",
    text: "Вишегигабитни преносни капацитети који спајају факултете, институте и кампусе.",
  },
  {
    icon: Network,
    title: "Повезаност академских и научних институција",
    text: "Интегрисана комуникациона платформа за размену података у 50 градова.",
  },
  {
    icon: Globe2,
    title: "Међународна мрежна повезаност",
    text: "Директна веза са глобалном истраживачком и образовном заједницом.",
  },
  {
    icon: Landmark,
    title: "Приступ европској мрежи GÉANT",
    text: "Равноправно учешће српских научника у међународним научним пројектима.",
  },
];

