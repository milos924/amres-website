const MONTHS_SR = [
  "јануар",
  "фебруар",
  "март",
  "април",
  "мај",
  "јун",
  "јул",
  "август",
  "септембар",
  "октобар",
  "новембар",
  "децембар",
];

const MONTHS_SHORT_SR = ["јан", "феб", "мар", "апр", "мај", "јун", "јул", "авг", "сеп", "окт", "нов", "дец"];

function parts(iso: string) {
  const [y = 0, m = 1, d = 1] = iso.slice(0, 10).split("-").map(Number);
  return { y, m, d };
}

/** "15. октобар 2026." — deterministic on server and client (no Intl dependency). */
export function formatDateSr(iso: string) {
  const { y, m, d } = parts(iso);
  return `${d}. ${MONTHS_SR[m - 1]} ${y}.`;
}

export function formatDateEn(iso: string) {
  const { y, m, d } = parts(iso);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(y, m - 1, d)));
}

export function dayMonthShortEn(iso: string) {
  const { m, d } = parts(iso);
  const month = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(2024, m - 1, 1)));
  return { day: String(d).padStart(2, "0"), month };
}

export function dayMonthShort(iso: string) {
  const { m, d } = parts(iso);
  return { day: String(d).padStart(2, "0"), month: MONTHS_SHORT_SR[m - 1] };
}

/** Format integer with dots as thousands separator (Serbian convention). */
export function formatNumberSr(n: number) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
