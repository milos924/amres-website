import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

import { englishCopy, englishInfoCopy } from "@/data/locales/en";

export type Lang = "sr" | "en";
/** Bilingual label: Serbian Cyrillic is the source language, English is the local translation. */
export type L = { sr: string; en: string };

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (label: L | string) => string;
};

const STORAGE_KEY = "amres-lang";

const localizePath = (pathname: string, lang: Lang) => {
  const unprefixed = pathname.replace(/^\/en(?=\/|$)/i, "") || "/";
  return lang === "en" ? `/en${unprefixed === "/" ? "" : unprefixed}` : unprefixed;
};

const replacePathLanguage = (lang: Lang) => {
  const pathname = window.location.pathname;
  const localized = localizePath(pathname, lang);
  if (localized !== pathname) {
    window.history.replaceState(window.history.state, "", `${localized}${window.location.search}${window.location.hash}`);
  }
};

const LangContext = createContext<LangContextValue>({
  lang: "sr",
  setLang: () => {},
  t: (label) => (typeof label === "string" ? label : label.sr),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const publicPath = useRouterState({ select: (state) => state.location.publicHref ?? state.location.pathname });
  const [lang, setLangState] = useState<Lang>(() => {
    const pathname = typeof window === "undefined" ? publicPath : window.location.pathname;
    return /^\/en(?:\/|$)/i.test(pathname) ? "en" : "sr";
  });

  useEffect(() => {
    const pathname = window.location.pathname;
    const urlLang: Lang | undefined = /^\/en(?:\/|$)/i.test(pathname) || /^\/en(?:\/|$)/i.test(publicPath) ? "en" : undefined;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const next = urlLang ?? (stored === "en" || stored === "sr" ? stored : "sr");
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    replacePathLanguage(next);
  }, [publicPath]);

  useEffect(() => {
    document.documentElement.lang = lang === "sr" ? "sr-Cyrl" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    replacePathLanguage(next);
  }, []);

  const t = useCallback(
    (label: L | string) =>
      typeof label === "string"
        ? lang === "en" ? englishInfoCopy[label] ?? englishCopy[label] ?? label : label
        : label[lang] || label.sr,
    [lang],
  );

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
