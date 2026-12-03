import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light" | "footer"; className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center",
        tone === "light" && "rounded-sm bg-background px-3 py-2",
        className,
      )}
    >
      <img
        src={tone === "footer" ? "/images/brand/amres-logo-en.png" : "/images/brand/amres-logo.png"}
        alt={tone === "footer" ? "AMRES – Serbian Academic Network" : "АМРЕС – Академска мрежа Србије"}
        width={300}
        height={tone === "footer" ? 73 : 77}
        className="h-11 w-auto"
      />
    </span>
  );
}
