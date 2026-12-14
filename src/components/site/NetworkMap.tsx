import { cn } from "@/lib/utils";
import { serbiaOutline } from "@/data/serbia-outline";
import { useLang } from "@/lib/i18n";
import { serbianLatin } from "@/lib/serbian";

type City = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  hub?: boolean;
  labelDx?: number;
  labelDy?: number;
  labelAnchor?: "start" | "end";
};

// AMRES points of presence shown on the infrastructure map (approximate coordinates).
const cities: City[] = [
  { id: "bg", name: "Београд", lat: 44.79, lon: 20.45, hub: true },
  { id: "ns", name: "Нови Сад", lat: 45.25, lon: 19.84, hub: true },
  { id: "ni", name: "Ниш", lat: 43.32, lon: 21.9, hub: true },
  { id: "kg", name: "Крагујевац", lat: 44.01, lon: 20.91, hub: true, labelDy: -2 },
  { id: "su", name: "Суботица", lat: 46.1, lon: 19.67 },
  { id: "ki", name: "Кикинда", lat: 45.83, lon: 20.47 },
  { id: "zr", name: "Зрењанин", lat: 45.38, lon: 20.39 },
  { id: "vs", name: "Вршац", lat: 45.12, lon: 21.3 },
  { id: "pa", name: "Панчево", lat: 44.87, lon: 20.64 },
  { id: "so", name: "Сомбор", lat: 45.77, lon: 19.11 },
  { id: "ap", name: "Апатин", lat: 45.67, lon: 18.98 },
  { id: "vb", name: "Врбас", lat: 45.57, lon: 19.64 },
  { id: "bc", name: "Бечеј", lat: 45.62, lon: 20.04 },
  { id: "in", name: "Инђија", lat: 45.05, lon: 20.08 },
  { id: "zv", name: "Зворник", lat: 44.38, lon: 19.12 },
  { id: "si", name: "Шид", lat: 45.13, lon: 19.23 },
  { id: "sm", name: "Сремска Митровица", lat: 44.97, lon: 19.61 },
  { id: "sa", name: "Шабац", lat: 44.75, lon: 19.69 },
  { id: "lo", name: "Лозница", lat: 44.53, lon: 19.22 },
  { id: "va", name: "Ваљево", lat: 44.27, lon: 19.89 },
  { id: "ue", name: "Ужице", lat: 43.86, lon: 19.84 },
  { id: "pr", name: "Пријепоље", lat: 43.39, lon: 19.65 },
  { id: "iv", name: "Ивањица", lat: 43.58, lon: 20.23 },
  { id: "ca", name: "Чачак", lat: 43.89, lon: 20.35 },
  { id: "kv", name: "Краљево", lat: 43.72, lon: 20.69 },
  { id: "ks", name: "Крушевац", lat: 43.58, lon: 21.33 },
  { id: "ja", name: "Јагодина", lat: 43.98, lon: 21.26, labelDx: 8, labelDy: 3.5 },
  { id: "vp", name: "Велика Плана", lat: 44.33, lon: 21.08 },
  { id: "ml", name: "Младеновац", lat: 44.44, lon: 20.70 },
  { id: "sd", name: "Смедерево", lat: 44.66, lon: 20.93, labelDy: -3 },
  { id: "po", name: "Пожаревац", lat: 44.62, lon: 21.19 },
  { id: "pa2", name: "Параћин", lat: 43.86, lon: 21.41 },
  { id: "gm", name: "Горњи Милановац", lat: 44.03, lon: 20.46, labelDy: -8, labelAnchor: "middle" },
  { id: "le", name: "Лесковац", lat: 42.99, lon: 21.94 },
  { id: "pk", name: "Прокупље", lat: 43.23, lon: 21.59 },
  { id: "vr", name: "Врање", lat: 42.55, lon: 21.9 },
  { id: "me", name: "Медвеђа", lat: 42.84, lon: 21.58, labelDx: 0, labelDy: 12, labelAnchor: "middle" },
  { id: "bu", name: "Бујановац", lat: 42.46, lon: 21.77 },
  { id: "pre", name: "Прешево", lat: 42.31, lon: 21.65 },
  { id: "bo", name: "Бор", lat: 44.08, lon: 22.1 },
  { id: "za", name: "Зајечар", lat: 43.9, lon: 22.27 },
  { id: "ne", name: "Неготин", lat: 44.23, lon: 22.53 },
  { id: "kl", name: "Кладово", lat: 44.61, lon: 22.61 },
  { id: "pi", name: "Пирот", lat: 43.15, lon: 22.59 },
  { id: "di", name: "Димитровград", lat: 43.02, lon: 22.77 },
  { id: "np", name: "Нови Пазар", lat: 43.14, lon: 20.51 },
  { id: "ra", name: "Рашка", lat: 43.29, lon: 20.62 },
  { id: "sj", name: "Сјеница", lat: 43.27, lon: 19.99 },
  { id: "tu", name: "Тутин", lat: 42.99, lon: 20.33 },
  { id: "km", name: "Косовска Митровица", lat: 42.89, lon: 20.87 },
];

const links: [string, string][] = [
  ["su", "ns"], ["su", "ki"], ["ki", "zr"], ["zr", "pa"], ["so", "ap"], ["ap", "ns"], ["ns", "vb"], ["ns", "bc"],
  ["ns", "in"], ["in", "bg"], ["ns", "sm"], ["sm", "si"], ["sm", "sa"], ["sa", "lo"], ["lo", "zv"],
  ["va", "ue"], ["ue", "pr"], ["sj", "np"], ["np", "tu"], ["np", "ra"], ["ra", "kv"], ["np", "km"],
  ["ue", "iv"], ["ue", "ca"], ["ca", "gm"], ["ca", "kv"], ["kv", "kg"], ["kv", "ks"], ["ks", "ja"],
  ["ml", "bg"], ["bg", "va"], ["sd", "po"], ["bo", "za"], ["za", "ne"], ["ne", "kl"],
  ["po", "vp"], ["bg", "vp"], ["vp", "ja"], ["ja", "pa2"], ["vp", "kg"], ["ni", "pi"], ["pi", "di"], ["ni", "pk"],
  ["ni", "le"], ["le", "me"], ["le", "vr"], ["vr", "bu"], ["vr", "pre"], ["ni", "ks"], ["ni", "za"], ["pa", "bg"], ["vs", "pa"],
];

const W = 400;
const H = 480;
const project = (lat: number, lon: number) => ({
  x: 30 + ((lon - 18.9) / 3.9) * (W - 60),
  y: 40 + ((46.3 - lat) / 3.9) * (H - 70),
});
const posMap = new Map(cities.map((c) => [c.id, project(c.lat, c.lon)]));
const at = (id: string) => posMap.get(id) ?? { x: 0, y: 0 };
const geant = project(46.42, 20.15); // Сегедин – GÉANT
// International links continue beyond the Serbia-only map outline.
const zagreb = { x: -105, y: 170 };
const sofia = { x: 390, y: 352 };

type Props = { variant?: "dark" | "light"; labels?: "hubs" | "all"; className?: string; title?: string };

export function NetworkMap({ variant = "dark", labels = "hubs", className, title = "Мапа АМРЕС мреже" }: Props) {
  const { lang } = useLang();
  const dark = variant === "dark";
  const line = dark ? "stroke-ink-foreground/20" : "stroke-navy/25";
  const flow = dark ? "stroke-signal" : "stroke-signal-strong";
  const node = dark ? "fill-ink-foreground" : "fill-navy";
  const label = dark ? "fill-ink-muted" : "fill-body";

  return (
    <svg viewBox={`0 -24 ${W} ${H + 30}`} role="img" aria-label={title} className={cn("h-auto w-full overflow-visible", className)}>
      <defs>
        <pattern id={`dots-${variant}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" className={dark ? "fill-ink-foreground/10" : "fill-navy/10"} />
        </pattern>
        <radialGradient id={`glow-${variant}`}>
          <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--signal)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#dots-${variant})`} />
      <path
        d={serbiaOutline}
        className={dark ? "fill-ink-foreground/[0.06]" : "fill-navy/[0.05]"}
      />

      {/* GÉANT uplink */}
      <line x1={at("su").x} y1={at("su").y} x2={geant.x} y2={geant.y - 18} className={cn(flow, "animate-flow")} strokeWidth="1.6" />
      <g transform={`translate(${geant.x}, ${geant.y - 26})`}>
        <rect x="-22" y="-8" width="44" height="15" rx="2" className={dark ? "fill-signal" : "fill-navy"} />
        <text textAnchor="middle" y="2.5" className={cn("font-mono text-[7px] font-bold", dark ? "fill-signal-foreground" : "fill-primary-foreground")}>
          GÉANT ↑
        </text>
      </g>

      {/* Straight international links from Belgrade */}
      <line x1={at("bg").x} y1={at("bg").y} x2={zagreb.x + 78} y2={zagreb.y - 5} className={cn(flow, "animate-flow")} strokeWidth="2.8" style={{ strokeDasharray: "8 12" }} />
      <g transform={`translate(${zagreb.x + 80}, ${zagreb.y})`}>
        <rect x="-2" y="-10" width="58" height="20" rx="2" className={dark ? "fill-signal" : "fill-navy"} />
        <text x="27" textAnchor="middle" y="3.5" className={cn("font-mono text-[8px] font-bold", dark ? "fill-signal-foreground" : "fill-primary-foreground")}>GÉANT ↑</text>
      </g>
      <line x1={at("bg").x} y1={at("bg").y} x2={sofia.x} y2={sofia.y} className={cn(flow, "animate-flow")} strokeWidth="1.6" />
      <g transform={`translate(${sofia.x}, ${sofia.y})`}>
        <circle r="3" className={cn(flow)} />
        <rect x="-22" y="-8" width="44" height="15" rx="2" className={dark ? "fill-signal" : "fill-navy"} />
        <text textAnchor="middle" y="2.5" className={cn("font-mono text-[7px] font-bold", dark ? "fill-signal-foreground" : "fill-primary-foreground")}>GÉANT ↑</text>
      </g>

      {links.map(([a, b], i) => (
        <g key={`${a}-${b}`}>
          <line x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} className={line} strokeWidth="1" />
          {i % 3 === 0 && (
            <line
              x1={at(a).x}
              y1={at(a).y}
              x2={at(b).x}
              y2={at(b).y}
              className={cn(flow, "animate-flow")}
              strokeWidth="1.3"
              style={{ animationDelay: `${(i % 7) * -0.35}s` }}
            />
          )}
        </g>
      ))}

      {cities.map((c, i) => {
        const p = at(c.id);
        const showLabel = labels === "all" || c.hub;
        return (
          <g key={c.id}>
            {c.hub && <circle cx={p.x} cy={p.y} r="22" fill={`url(#glow-${variant})`} />}
            {c.hub && (
              <circle
                cx={p.x}
                cy={p.y}
                r="6"
                className={cn(flow, "animate-node-pulse fill-none")}
                strokeWidth="1"
                style={{ animationDelay: `${i * -0.4}s` }}
              />
            )}
            <circle cx={p.x} cy={p.y} r={c.hub ? 4.2 : 2.4} className={c.hub ? (dark ? "fill-signal" : "fill-signal-strong") : node} />
            {showLabel && (
              <text
                x={p.x + (c.labelDx ?? (c.hub ? 9 : 6))}
                y={p.y + (c.labelDy ?? 3.5)}
                textAnchor={c.labelAnchor}
                className={cn(label, c.hub ? "text-[11px] font-semibold" : "text-[8.5px]", c.hub && dark && "fill-ink-foreground")}
              >
                {lang === "en" ? serbianLatin(c.name) : c.name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export const pointsOfPresence = 50;
