import { FileText, Newspaper, Search, Wrench } from "lucide-react";
import { useEffect, useState } from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { amresExtraLinks, amresLinks, type Href } from "@/data/navigation";
import { useContent } from "@/lib/content";
import { englishNews, englishServices } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { useNavigateHref } from "./useNavigateHref";

const pages: { label: string; href: Href }[] = [
  ...[...amresLinks, ...amresExtraLinks].map((l) => ({ label: l.label.sr, href: l.href })),
  { label: "Услуге за институције", href: { to: "/usluge-za-institucije" } },
  { label: "Услуге за крајње кориснике", href: { to: "/usluge-za-krajnje-korisnike" } },
  { label: "Вести", href: { to: "/vesti" } },
  { label: "Догађаји", href: { to: "/dogadjaji" } },
  { label: "Контакт", href: { to: "/kontakt" } },
];

export function SiteSearch({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const go = useNavigateHref();
  const { t, lang } = useLang();
  const { infoPages, news, services } = useContent();
  const searchablePages = [...pages, ...infoPages.map((p) => ({ label: p.title, href: { info: p.slug } as Href }))];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const select = (href: Href) => {
    setOpen(false);
    go(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent hover:text-navy",
          className,
        )}
        aria-label={t({ sr: "Претрага сајта", en: "Search the site" })}
      >
        <Search className="size-[18px]" />
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder={t({ sr: "Претражите странице, услуге и вести…", en: "Search pages, services and news…" })} />
        <CommandList className="max-h-[420px]">
          <CommandEmpty>{t({ sr: "Нема резултата.", en: "No results." })}</CommandEmpty>
          <CommandGroup heading={t("Услуге")}>
            {services.map((s) => (
              <CommandItem key={s.slug} value={`${s.title} ${s.short} ${englishServices[s.slug]?.title ?? ""} ${englishServices[s.slug]?.short ?? ""}`} onSelect={() => select({ service: s.slug })}>
                <Wrench className="text-signal-strong" />
                {lang === "en" ? englishServices[s.slug]?.title ?? t(s.title) : s.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading={t("Странице")}>
            {searchablePages.map((p) => (
              <CommandItem key={p.label} value={p.label} onSelect={() => select(p.href)}>
                <FileText className="text-signal-strong" />
                {t(p.label)}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading={t("Вести")}>
            {news.map((n) => (
              <CommandItem key={n.slug} value={n.title} onSelect={() => select({ news: n.slug })}>
                <Newspaper className="text-signal-strong" />
                {lang === "en" ? englishNews[n.slug]?.title ?? t(n.title) : n.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
