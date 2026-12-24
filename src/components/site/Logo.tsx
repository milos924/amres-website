import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light" | "footer"; className?: string }) {
  const { lang } = useLang();
  const english = lang === "en";
  const src = tone === "footer"
    ? english ? "/images/brand/amres-logo-en.png" : "/images/brand/amres-horiz-cir-300-web_old.png"
    : english ? "/images/brand/amres-latinica-300.png" : "/images/brand/amres-horiz-cir-300-web_old.png";
  return (
    <span
      className={cn(
        "flex items-center",
        tone === "light" && "rounded-sm bg-background px-3 py-2",
        className,
      )}
    >
      <img
        src={src}
        alt={english ? "AMRES – Serbian Academic Network" : "АМРЕС – Академска мрежа Србије"}
        width={300}
        height={tone === "footer" ? 73 : 77}
        className={tone === "footer" ? "h-14 w-auto" : "h-11 w-auto"}
      />
    </span>
  );
}
