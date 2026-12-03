import { cn } from "@/lib/utils";
import { serbiaOutline } from "@/data/serbia-outline";

type City = { id: string; name: string; lat: number; lon: number; hub?: boolean };

// Selected AMRES points of presence (approximate coordinates).
const cities: City[] = [
  { id: "su", name: "Суботица", lat: 46.1, lon: 19.67 },
  { id: "so", name: "Сомбор", lat: 45.77, lon: 19.11 },
  { id: "ki", name: "Кикинда", lat: 45.83, lon: 20.47 },
  { id: "ns", name: "Нови Сад", lat: 45.25, lon: 19.84, hub: true },
  { id: "zr", name: "Зрењанин", lat: 45.38, lon: 20.39 },
  { id: "vs", name: "Вршац", lat: 45.12, lon: 21.3 },
  { id: "pa", name: "Панчево", lat: 44.87, lon: 20.64 },
  { id: "bg", name: "Београд", lat: 44.79, lon: 20.45, hub: true },
  { id: "sm", name: "Ср. Митровица", lat: 44.97, lon: 19.61 },
  { id: "sa", name: "Шабац", lat: 44.75, lon: 19.69 },
  { id: "lo", name: "Лозница", lat: 44.53, lon: 19.22 },
  { id: "va", name: "Ваљево", lat: 44.27, lon: 19.89 },
  { id: "sd", name: "Смедерево", lat: 44.66, lon: 20.93 },
  { id: "po", name: "Пожаревац", lat: 44.62, lon: 21.19 },
  { id: "kg", name: "Крагујевац", lat: 44.01, lon: 20.91, hub: true },
  { id: "ja", name: "Јагодина", lat: 43.98, lon: 21.26 },
  { id: "ue", name: "Ужице", lat: 43.86, lon: 19.84 },
  { id: "ca", name: "Чачак", lat: 43.89, lon: 20.35 },
  { id: "kv", name: "Краљево", lat: 43.72, lon: 20.69 },
  { id: "ks", name: "Крушевац", lat: 43.58, lon: 21.33 },
  { id: "bo", name: "Бор", lat: 44.08, lon: 22.1 },
  { id: "za", name: "Зајечар", lat: 43.9, lon: 22.27 },
  { id: "ni", name: "Ниш", lat: 43.32, lon: 21.9, hub: true },
  { id: "pi", name: "Пирот", lat: 43.15, lon: 22.59 },
  { id: "np", name: "Нови Пазар", lat: 43.14, lon: 20.51 },
  { id: "pk", name: "Прокупље", lat: 43.23, lon: 21.59 },
  { id: "le", name: "Лесковац", lat: 42.99, lon: 21.94 },
  { id: "km", name: "К. Митровица", lat: 42.89, lon: 20.87 },
  { id: "vr", name: "Врање", lat: 42.55, lon: 21.9 },
];

const links: [string, string][] = [
  ["su", "ns"], ["su", "so"], ["so", "ns"], ["su", "ki"], ["ki", "zr"], ["zr", "bg"], ["ns", "bg"],
  ["ns", "sm"], ["sm", "sa"], ["vs", "pa"], ["pa", "bg"], ["bg", "sa"], ["sa", "lo"], ["lo", "va"],
  ["bg", "va"], ["va", "ue"], ["ue", "ca"], ["ca", "kv"], ["kv", "np"], ["np", "km"], ["bg", "sd"],
  ["sd", "po"], ["po", "bo"], ["bo", "za"], ["za", "ni"], ["bg", "kg"], ["kg", "ca"], ["kg", "ja"],
  ["ja", "ks"], ["ks", "kv"], ["ja", "ni"], ["ni", "pk"], ["pk", "km"], ["ni", "pi"], ["ni", "le"], ["le", "vr"],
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

type Props = { variant?: "dark" | "light"; labels?: "hubs" | "all"; className?: string; title?: string };

export function NetworkMap({ variant = "dark", labels = "hubs", className, title = "Мапа АМРЕС мреже" }: Props) {
  const dark = variant === "dark";
  const line = dark ? "stroke-ink-foreground/20" : "stroke-navy/25";
  const flow = dark ? "stroke-signal" : "stroke-signal-strong";
  const node = dark ? "fill-ink-foreground" : "fill-navy";
  const label = dark ? "fill-ink-muted" : "fill-body";

  return (
    <svg viewBox={`0 -24 ${W} ${H + 30}`} role="img" aria-label={title} className={cn("h-auto w-full", className)}>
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
        <rect x="-34" y="-11" width="68" height="20" rx="2" className={dark ? "fill-signal" : "fill-navy"} />
        <text textAnchor="middle" y="3.5" className={cn("font-mono text-[9px] font-semibold", dark ? "fill-signal-foreground" : "fill-primary-foreground")}>
          GÉANT ↑
        </text>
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
                x={p.x + (c.hub ? 9 : 6)}
                y={p.y + 3.5}
                className={cn(label, c.hub ? "text-[11px] font-semibold" : "text-[8.5px]", c.hub && dark && "fill-ink-foreground")}
              >
                {c.name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export const pointsOfPresence = 50;
