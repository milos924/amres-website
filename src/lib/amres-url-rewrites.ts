import { infoPages } from "@/data/info-pages";
import { services } from "@/data/services";

const currentToLegacy: Record<string, string> = {
  "/o-nama": "/amres/o-nama",
  "/hronologija": "/amres/hronologija-razvoja",
  "/organizacija": "/amres/organizacija",
  "/infrastruktura": "/amres/amres-infrastruktura",
  "/medjunarodna-saradnja": "/amres/medjunarodna-saradnja-projekti",
  "/dokumenti": "/amres/dokumenti",
  "/nabavke": "/amres/nabavke",
  "/usluge-za-institucije": "/institucije/usluge-za-amres-korisnike",
  "/usluge-za-krajnje-korisnike": "/krajnji-korisnici/usluge-za-krajnje-korisnike",
  "/politika-privatnosti": "/amres/politika-privatnosti",
  "/uslovi-koriscenja": "/amres/uslovi-koriscenja",
};

const legacyServiceSlugs: Record<string, string> = {
  "eduroam-krajnji-korisnici": "eduroam",
  povezivanje: "povezivanje-na-amres-infrastrukturu",
  "iamres-federacija": "iamres-federacija-identiteta",
  "medija-portal": "media-portal",
  "vpn-krajnji-korisnici": "vpn",
  gds: "video-konferencije/gds",
  "multipoint-video-konferencije": "video-konferencije/multipoint-video-konferencije",
  gatekeeper: "video-konferencije/gatekeeper",
  "tcs-procedura": "digitalni-sertifikati/kako-pribaviti-sertifikat",
  "iamres-recnik": "iamres-federacija-identiteta/recnik-pojmova",
  "iamres-mrps": "iamres-federacija-identiteta/mrps",
  "iamres-nacin-rada": "iamres-federacija-identiteta/iamres-nacin-rada",
};

const preferredServiceGroups: Record<string, "institucije" | "krajnji-korisnici"> = {
  eduroam: "institucije",
  "eduroam-krajnji-korisnici": "krajnji-korisnici",
  "medija-portal": "krajnji-korisnici",
};

const legacyInfoSlugs: Record<string, string> = {
  "kako-postati-korisnik": "kako-postati-amres-korisnik",
  "kontakt-osobe": "osobe-za-kontakt-sa-amres",
  "prava-i-obaveze": "prava-obaveze",
  "prava-i-obaveze-korisnika": "prava-i-obaveze",
};

const legacyInfoPaths: Record<string, string> = {
  "procedura-pribavljanja-sertifikata": "/institucije/digitalni-sertifikati/kako-pribaviti-sertifikat",
  "nacin-rada-amres-proksi-uredjaja": "/institucije/veb-proksi/nacin-rada-amres-proksi-uredjaja",
};

const currentToLegacyDynamic: Record<string, string> = {};
const legacyToCurrent = new Map<string, string>();

for (const [currentPath, legacyPath] of Object.entries(currentToLegacy)) {
  legacyToCurrent.set(legacyPath.toLowerCase(), currentPath);
}

for (const page of infoPages) {
  const group = page.group === "institucije" ? "institucije" : "krajnji-korisnici";
  const legacySlug = legacyInfoSlugs[page.slug] ?? page.slug;
  const publicPath = legacyInfoPaths[page.slug] ?? `/${group}/${legacySlug}`;
  currentToLegacyDynamic[`/info/${page.slug}`] = publicPath;
  legacyToCurrent.set(publicPath.toLowerCase(), `/info/${page.slug}`);
}

for (const service of services) {
  const legacySlug = legacyServiceSlugs[service.slug] ?? service.slug;
  const preferredGroup = preferredServiceGroups[service.slug]
    ?? (service.audience.includes("institucije") ? "institucije" : "krajnji-korisnici");
  const publicPath = `/${preferredGroup}/${legacySlug}`;
  currentToLegacyDynamic[`/usluge/${service.slug}`] = publicPath;

  for (const audience of service.audience) {
    const group = audience === "institucije" ? "institucije" : "krajnji-korisnici";
    legacyToCurrent.set(`/${group}/${legacySlug}`.toLowerCase(), `/usluge/${service.slug}`);
  }
}

function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

export const amresUrlRewrites = {
  input: ({ url }: { url: URL }) => {
    url.pathname = url.pathname.replace(/^\/en(?=\/|$)/i, "") || "/";
    const path = normalizePath(url.pathname).toLowerCase();
    if (
      path === "/institucije/iamres-federacija-identiteta" ||
      path === "/institucije/csirt" ||
      path === "/institucije/digitalni-sertifikati" ||
      path === "/institucije/veb-proksi" ||
      path === "/institucije/digitalni-sertifikati/kako-pribaviti-sertifikat"
    ) return url;
    const rewritten = legacyToCurrent.get(path);
    if (rewritten) url.pathname = rewritten;
    return url;
  },
  output: ({ url }: { url: URL }) => {
    const path = normalizePath(url.pathname);
    const rewritten = currentToLegacy[path] ?? currentToLegacyDynamic[path];
    if (rewritten) url.pathname = rewritten;
    const lang = typeof window !== "undefined" ? window.localStorage.getItem("amres-lang") : null;
    if (lang === "en" && !/^\/en(?:\/|$)/i.test(url.pathname)) {
      url.pathname = `/en${url.pathname === "/" ? "" : url.pathname}`;
    }
    return url;
  },
};
