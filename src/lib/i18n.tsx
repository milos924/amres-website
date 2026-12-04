import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { englishCopy } from "@/data/locales/en";
import { translateSerbianBatch } from "@/lib/translation.server";

export type Lang = "sr" | "en";
/** Bilingual label: Serbian Cyrillic is the source language, English is the secondary version. */
export type L = { sr: string; en: string };

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (label: L | string) => string;
};

const STORAGE_KEY = "amres-lang";
const TRANSLATION_CACHE_KEY = "amres-translation-cache-v2";

function splitTranslationText(text: string, maxBytes = 440): string[] {
  const words = text.trim().split(/\s+/u);
  const chunks: string[] = [];
  let chunk = "";
  for (const word of words) {
    const candidate = chunk ? `${chunk} ${word}` : word;
    if (chunk && new TextEncoder().encode(candidate).length > maxBytes) {
      chunks.push(chunk);
      chunk = word;
    } else {
      chunk = candidate;
    }
  }
  if (chunk) chunks.push(chunk);
  return chunks;
}

/** Translate page text that has no authored English copy through the server translator. */
function useDocumentTranslation(lang: Lang) {
  const originalsRef = useRef(new WeakMap<Text, string>());
  const activeRef = useRef(new WeakSet<Text>());
  useEffect(() => {
    const originals = originalsRef.current;
    const active = activeRef.current;
    const queued = new Set<Text>();
    let stopped = false;
    let translating = false;

    const readCache = (): Record<string, string> => {
      try {
        return JSON.parse(localStorage.getItem(TRANSLATION_CACHE_KEY) || "{}");
      } catch {
        return {};
      }
    };

    const visit = (root: Node) => {
      if (root instanceof Text) {
        queued.add(root);
        return;
      }
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || parent.closest("script,style,noscript,textarea,input,select,code,pre,[translate=\"no\"]")) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      let node: Node | null;
      while ((node = walker.nextNode())) queued.add(node as Text);
    };

    const runQueue = async () => {
      if (translating || stopped) return;
      translating = true;
      const cache = readCache();
      const pending = new Map<Text, { source: string; translated: string }>();
      const apiQueue: Array<{ node: Text; source: string }> = [];
      while (queued.size) {
        const node = queued.values().next().value as Text | undefined;
        if (!node) break;
        queued.delete(node);
        if (!node.isConnected || active.has(node)) continue;
        const source = node.data.trim();
        if (!source || !/[\u0400-\u04FF]/.test(source)) continue;
        originals.set(node, node.data);
        if (cache[source]) pending.set(node, { source, translated: cache[source] });
        else apiQueue.push({ node, source });
      }

      const chunks = apiQueue.flatMap((item) =>
        splitTranslationText(item.source, 4200).map((source, index, all) => ({
          ...item,
          original: item.source,
          source,
          index,
          count: all.length,
        })),
      );
      const batches: typeof chunks[] = [];
      let batch: typeof chunks = [];
      let bytes = 0;
      for (const item of chunks) {
        const itemBytes = new TextEncoder().encode(item.source).length;
        if (batch.length >= 100 || bytes + itemBytes > 4500) {
          if (batch.length) batches.push(batch);
          batch = [];
          bytes = 0;
        }
        batch.push(item);
        bytes += itemBytes;
      }
      if (batch.length) batches.push(batch);

      const translatedByNode = new Map<Text, { source: string; parts: string[]; count: number }>();
      let cursor = 0;
      const translateBatch = async () => {
        while (cursor < batches.length && !stopped) {
          const current = batches[cursor++];
          if (!current) continue;
          let result: Awaited<ReturnType<typeof translateSerbianBatch>> | undefined;
          for (let attempt = 0; attempt < 3 && !result && !stopped; attempt += 1) {
            try {
              result = await translateSerbianBatch({ data: { texts: current.map((item) => item.source) } });
            } catch (error) {
              const message = error instanceof Error ? error.message : "";
              if (/not configured/i.test(message) || attempt === 2) {
                console.error("Page translation failed.", error);
              } else {
                await new Promise((resolve) => setTimeout(resolve, 400 * 2 ** attempt));
              }
            }
          }
          if (result) {
            current.forEach((item, index) => {
              const translated = result.translations[index];
              if (!translated) return;
              cache[item.source] = translated;
              const entry = translatedByNode.get(item.node) ?? {
                source: item.original,
                parts: Array.from({ length: item.count }, () => ""),
                count: item.count,
              };
              entry.parts[item.index] = translated;
              translatedByNode.set(item.node, entry);
            });
          }
        }
      };
      await Promise.all(Array.from({ length: Math.min(4, batches.length) }, () => translateBatch()));
      for (const [node, entry] of translatedByNode) {
        if (entry.parts.length === entry.count && entry.parts.every(Boolean)) {
          const translated = entry.parts.join(" ");
          cache[entry.source] = translated;
          pending.set(node, { source: entry.source, translated });
        }
      }

      if (!stopped) {
        for (const [node, item] of pending) {
          if (!node.isConnected) continue;
          node.data = node.data.replace(item.source, item.translated);
          active.add(node);
        }
        try {
          localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(cache));
        } catch {
          // Translation still works when browser storage is full or unavailable.
        }
      }
      translating = false;
      if (queued.size && !stopped) void runQueue();
    };

    if (lang === "sr") {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const textNode = node as Text;
        const original = originals.get(textNode);
        if (original !== undefined) {
          textNode.data = original;
          active.delete(textNode);
        }
      }
      return;
    }

    visit(document.body);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const added of record.addedNodes) visit(added);
        if (record.type === "characterData" && record.target instanceof Text && /[\u0400-\u04FF]/.test(record.target.data)) {
          active.delete(record.target);
          originals.set(record.target, record.target.data);
          queued.add(record.target);
        }
      }
      void runQueue();
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    void runQueue();

    return () => {
      stopped = true;
      observer.disconnect();
    };
  }, [lang]);
}

const LangContext = createContext<LangContextValue>({
  lang: "sr",
  setLang: () => {},
  t: (label) => (typeof label === "string" ? label : label.sr),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const publicPath = useRouterState({ select: (state) => state.location.publicHref ?? state.location.pathname });
  const [lang, setLangState] = useState<Lang>(() => /^\/en(?:\/|$)/i.test(publicPath) ? "en" : "sr");

  useEffect(() => {
    const fromUrl: Lang | undefined = /^\/en(?:\/|$)/i.test(publicPath) ? "en" : undefined;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const next = fromUrl ?? (stored === "en" || stored === "sr" ? stored : "sr");
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);

    const pathname = window.location.pathname;
    const unprefixed = pathname.replace(/^\/en(?=\/|$)/i, "") || "/";
    const localized = next === "en"
      ? `/en${unprefixed === "/" ? "" : unprefixed}`
      : unprefixed;
    if (localized !== pathname) {
      window.history.replaceState(window.history.state, "", `${localized}${window.location.search}${window.location.hash}`);
    }
  }, [publicPath]);

  useEffect(() => {
    document.documentElement.lang = lang === "sr" ? "sr-Cyrl" : "en";
  }, [lang]);

  useDocumentTranslation(lang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    const pathname = window.location.pathname;
    const unprefixed = pathname.replace(/^\/en(?=\/|$)/i, "") || "/";
    const localized = next === "en"
      ? `/en${unprefixed === "/" ? "" : unprefixed}`
      : unprefixed;
    if (localized !== pathname) {
      window.history.replaceState(window.history.state, "", `${localized}${window.location.search}${window.location.hash}`);
    }
  }, []);

  const t = useCallback(
    (label: L | string) =>
      typeof label === "string"
        ? lang === "en" ? englishCopy[label] ?? label : label
        : label[lang] || label.sr,
    [lang],
  );

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
