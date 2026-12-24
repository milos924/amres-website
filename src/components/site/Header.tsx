import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Headset, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { mainNav, type NavItem } from "@/data/navigation";
import { site, telHref } from "@/data/site";
import { useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { AppLink } from "./AppLink";
import { Logo } from "./Logo";
import { SiteSearch } from "./SiteSearch";

function LanguageSwitch({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { lang, setLang } = useLang();
  const options: { id: Lang; label: string; aria: string }[] = [
    { id: "sr", label: "СРБ", aria: "Српски" },
    { id: "en", label: "ENG", aria: "English" },
  ];
  return (
    <div role="group" aria-label="Језик / Language" className="flex items-center gap-1">
      {options.map((o, i) => (
        <span key={o.id} className="flex items-center gap-1">
          {i > 0 && <span className={tone === "dark" ? "text-ink-muted/50" : "text-border"}>/</span>}
          <button
            type="button"
            lang={o.id}
            aria-label={o.aria}
            aria-pressed={lang === o.id}
            onClick={() => setLang(o.id)}
            className={cn(
              "rounded-sm px-1.5 py-0.5 font-mono text-[0.7rem] font-medium tracking-wider transition-colors",
              tone === "dark"
                ? lang === o.id
                  ? "text-signal"
                  : "text-ink-muted hover:text-ink-foreground"
                : lang === o.id
                  ? "bg-navy text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        </span>
      ))}
    </div>
  );
}

function TopBar() {
  const { t } = useLang();
  return (
    <div className="bg-ink text-ink-muted">
      <div className="container-site flex h-9 items-center justify-between gap-4 text-xs">
        <div className="flex min-w-0 items-center gap-5">
          <span className="flex items-center gap-1.5 text-ink-foreground">
            <Headset className="size-3.5 text-signal" aria-hidden="true" />
            <span className="font-medium">{t({ sr: "Подршка 24/7", en: "Support 24/7" })}</span>
          </span>
          <a href={telHref(site.supportPhone)} className="hidden items-center gap-1.5 transition-colors hover:text-ink-foreground sm:flex">
            <Phone className="size-3.5" aria-hidden="true" />
            {site.supportPhone}
          </a>
          <a href={`mailto:${site.emailHelpdesk}`} className="hidden items-center gap-1.5 transition-colors hover:text-ink-foreground md:flex">
            <Mail className="size-3.5" aria-hidden="true" />
            {site.emailHelpdesk}
          </a>
        </div>
        <LanguageSwitch />
      </div>
    </div>
  );
}

function MegaPanel({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const { t } = useLang();
  const cols = item.columns ?? [];
  return (
    <div className="container-site grid gap-x-10 gap-y-8 py-9 lg:grid-cols-12">
      {item.intro && (
        <div className="relative overflow-hidden rounded-sm bg-ink p-7 text-ink-foreground lg:col-span-4">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
          <div className="relative">
            <p className="eyebrow text-signal">АМРЕС</p>
            <p className="mt-3 text-lg font-semibold leading-snug text-ink-foreground">{t(item.intro.title)}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t(item.intro.text)}</p>
            <AppLink
              href={item.intro.href}
              onClick={onNavigate}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-signal"
            >
              {t(item.intro.cta)}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </AppLink>
          </div>
        </div>
      )}
      <div
        className={cn(
          "grid gap-x-8 gap-y-8 sm:grid-cols-2",
          item.intro ? "lg:col-span-8 lg:grid-cols-2" : "lg:col-span-12 lg:grid-cols-4",
        )}
      >
        {cols.map((col, ci) => (
          <div key={ci}>
            <p className="eyebrow flex items-center gap-2 border-b pb-3 text-navy">
              <span className="text-signal-strong">{String(ci + 1).padStart(2, "0")}</span>
              {t(col.title)}
            </p>
            <ul className="mt-3 space-y-0.5">
              {col.links.map((l, li) => (
                <li key={li} className={l.children ? "group/iamres" : undefined}>
                  <AppLink
                    href={l.href}
                    onClick={onNavigate}
                    className="group -mx-2 flex items-center justify-between gap-2 rounded-sm px-2 py-2 text-[0.92rem] text-body transition-colors hover:bg-mist hover:text-navy"
                    activeClassName="text-navy font-medium"
                  >
                    <span>{t(l.label)}</span>
                    {l.children ? (
                      <ChevronDown className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover/iamres:rotate-180 group-focus-within/iamres:rotate-180" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="size-3.5 -translate-x-1 text-signal-strong opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    )}
                  </AppLink>
                  {l.children && (
                    <ul className="ml-2 hidden border-l border-border pl-3 group-hover/iamres:block group-focus-within/iamres:block">
                      {l.children.map((child) => (
                        <li key={child.label.sr}>
                          <AppLink href={child.href} onClick={onNavigate} className="block rounded-sm px-2 py-1.5 text-sm text-body hover:bg-mist hover:text-navy">
                            {t(child.label)}
                          </AppLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileNav({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { t } = useLang();
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-md [&>button]:hidden">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <SheetTitle className="sr-only">{t({ sr: "Главни мени", en: "Main menu" })}</SheetTitle>
          <Link to="/" onClick={close} aria-label={t({ sr: "АМРЕС – почетна страна", en: "AMRES – homepage" })}>
            <Logo />
          </Link>
          <SheetClose className="inline-flex size-10 items-center justify-center rounded-md hover:bg-accent" aria-label="Затвори мени">
            <X className="size-5" />
          </SheetClose>
        </div>
        <nav aria-label={t({ sr: "Главни мени", en: "Main menu" })} className="flex-1 px-5 py-2">
          <Accordion type="single" collapsible>
            {mainNav.map((item) =>
              item.columns ? (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger className="py-4 text-[0.95rem] font-semibold uppercase tracking-wide text-foreground hover:no-underline">
                    {t(item.label)}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-5 pb-5">
                    {item.columns.map((col, ci) => (
                      <div key={ci}>
                        <p className="eyebrow mb-2 text-navy">{t(col.title)}</p>
                        <ul className="space-y-0.5 border-l pl-3">
                          {col.links.map((l, li) => (
                            <li key={li}>
                              <AppLink href={l.href} onClick={close} className="block py-1.5 text-sm text-body hover:text-navy">
                                {t(l.label)}
                              </AppLink>
                              {l.children && (
                                <ul className="mb-2 ml-3 border-l pl-3">
                                  {l.children.map((child) => (
                                    <li key={child.label.sr}>
                                      <AppLink href={child.href} onClick={close} className="block py-1.5 text-sm text-muted-foreground hover:text-navy">
                                        {t(child.label)}
                                      </AppLink>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <div key={item.id} className="border-b">
                  <AppLink
                    href={item.href!}
                    onClick={close}
                    className="block py-4 text-[0.95rem] font-semibold uppercase tracking-wide text-foreground"
                  >
                    {t(item.label)}
                  </AppLink>
                </div>
              ),
            )}
          </Accordion>
        </nav>
        <div className="space-y-3 border-t bg-mist px-5 py-5 text-sm">
          <LanguageSwitch tone="light" />
          <a href={telHref(site.supportPhone)} className="flex items-center gap-2 text-foreground">
            <Phone className="size-4 text-signal-strong" /> {site.supportPhone}
          </a>
          <a href={`mailto:${site.emailHelpdesk}`} className="flex items-center gap-2 text-foreground">
            <Mail className="size-4 text-signal-strong" /> {site.emailHelpdesk}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function Header() {
  const { t, lang, setLang } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpenId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenId(null), 160);
  };
  const cancelClose = () => window.clearTimeout(closeTimer.current);

  const active = mainNav.find((n) => n.id === openId);
  const isSectionActive = (item: NavItem) => {
    if (item.id === "amres")
      return ["/o-nama", "/hronologija", "/organizacija", "/infrastruktura", "/medjunarodna-saradnja", "/dokumenti", "/nabavke"].some((p) =>
        pathname.startsWith(p),
      );
    if (item.id === "institucije") return pathname.startsWith("/usluge-za-institucije") || pathname.startsWith("/institucije/iamres-federacija-identiteta") || pathname.startsWith("/institucije/digitalni-sertifikati") || pathname.startsWith("/institucije/csirt");
    if (item.id === "krajnji") return pathname.startsWith("/usluge-za-krajnje-korisnike");
    return false;
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-signal px-4 py-2 font-semibold text-signal-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t({ sr: "Пређи на садржај", en: "Skip to content" })}
      </a>
      <TopBar />
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background/95 backdrop-blur transition-shadow supports-[backdrop-filter]:bg-background/85",
          (scrolled || openId) && "shadow-[0_8px_30px_-18px_color-mix(in_oklab,var(--ink)_45%,transparent)]",
        )}
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelClose}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-6">
          <Link to="/" aria-label={t({ sr: "АМРЕС – почетна страна", en: "AMRES – homepage" })} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label={t({ sr: "Главни мени", en: "Main menu" })} className="hidden h-full lg:block">
            <ul className="flex h-full items-stretch">
              {mainNav.map((item) => {
                const isOpen = openId === item.id;
                const base =
                  "relative flex h-full items-center gap-1.5 px-4 text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:text-navy after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-signal after:transition-transform";
                return (
                  <li key={item.id} className="h-full" onMouseEnter={item.columns ? undefined : () => setOpenId(null)}>
                    {item.columns ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls="mega-panel"
                        onMouseEnter={() => {
                          cancelClose();
                          setOpenId(item.id);
                        }}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className={cn(base, (isOpen || isSectionActive(item)) && "text-navy after:scale-x-100")}
                      >
                        {t(item.label)}
                        <ChevronDown className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} />
                      </button>
                    ) : (
                      <AppLink
                        href={item.href!}
                        className={cn(base, "hover:after:scale-x-100")}
                        activeClassName="text-navy after:scale-x-100"
                      >
                        {t(item.label)}
                      </AppLink>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <SiteSearch />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-accent lg:hidden"
              aria-label={t({ sr: "Отвори мени", en: "Open menu" })}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>

        {active?.columns && (
          <div
            id="mega-panel"
            className="absolute inset-x-0 top-full hidden border-b border-t bg-background shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--ink)_35%,transparent)] animate-in fade-in slide-in-from-top-1 duration-200 lg:block"
          >
            <MegaPanel item={active} onNavigate={() => setOpenId(null)} />
          </div>
        )}
      </header>
      {lang === "en" && (
        <div className="border-b bg-mist">
          <div className="container-site flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
            <p className="text-body">
              The English version of the content is being prepared. Navigation and contact information are available in English.
            </p>
            <button type="button" onClick={() => setLang("sr")} className="font-semibold text-navy hover:underline">
              Прикажи на српском
            </button>
          </div>
        </div>
      )}
      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </>
  );
}
