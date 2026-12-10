import { SectionSideNav } from "@/components/site/SectionSideNav";

const links = [
  {
    label: { sr: "Начин рада АМРЕС прокси уређаја", en: "How AMRES proxy devices work" },
    href: { info: "nacin-rada-amres-proksi-uredjaja" },
  },
  {
    label: { sr: "Услуга веб-филтрирања", en: "Web filtering service" },
    href: { service: "filtriranje-saobracaja" },
  },
] as const;

export function WebProxyNavigation() {
  return <SectionSideNav title={{ sr: "Веб-прокси", en: "Web proxy" }} links={links} />;
}
