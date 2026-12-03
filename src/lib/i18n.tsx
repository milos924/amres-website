import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { englishCopy } from "@/data/locales/en";

export type Lang = "sr" | "en";
/** Bilingual label: Serbian Cyrillic is the source language, English is the secondary version. */
export type L = { sr: string; en: string };

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (label: L | string) => string;
};

const STORAGE_KEY = "amres-lang";
const TRANSLATION_CACHE_KEY = "amres-translation-cache-v1";
const GOOGLE_TRANSLATE_API_KEY = import.meta.env["VITE_GOOGLE_TRANSLATE_API_KEY"] as string | undefined;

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

/** Translate page text that has no authored English copy. MyMemory is keyless,
 * but its free anonymous allowance is limited, so successful results are cached. */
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

      if (GOOGLE_TRANSLATE_API_KEY) {
        // Google accepts arrays of strings, so one request can translate many
        // page fragments together (up to 5,000 characters per request).
        const batches: typeof apiQueue[] = [];
        let batch: typeof apiQueue = [];
        let chars = 0;
        for (const item of apiQueue) {
          if (batch.length >= 100 || chars + item.source.length > 4500) {
            if (batch.length) batches.push(batch);
            batch = [];
            chars = 0;
          }
          batch.push(item);
          chars += item.source.length;
        }
        if (batch.length) batches.push(batch);
        let cursor = 0;
        const translateBatch = async () => {
          while (cursor < batches.length && !stopped) {
            const current = batches[cursor++];
            if (!current) continue;
            try {
              const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(GOOGLE_TRANSLATE_API_KEY)}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ q: current.map((item) => item.source), source: "sr", target: "en", format: "text" }),
              });
              if (!response.ok) continue;
              const result = await response.json() as { data?: { translations?: Array<{ translatedText?: string }> } };
              const translations = result.data?.translations ?? [];
              current.forEach((item, index) => {
                const translated = translations[index]?.translatedText?.trim();
                if (translated) {
                  cache[item.source] = translated;
                  pending.set(item.node, { source: item.source, translated });
                }
              });
            } catch {
              // Leave failed fragments in Serbian; do not replace them with partial text.
            }
          }
        };
        await Promise.all(Array.from({ length: Math.min(4, batches.length) }, () => translateBatch()));
      } else {
        // Split long paragraphs into valid MyMemory requests. The public API
        // rejects q values above 500 bytes, which used to leave whole paragraphs untranslated.
        let cursor = 0;
        let quotaReached = false;
        const translateOne = async () => {
          while (cursor < apiQueue.length && !stopped && !quotaReached) {
            const item = apiQueue[cursor++];
            if (!item) continue;
            try {
              const chunks = splitTranslationText(item.source);
              const translatedChunks: string[] = [];
              for (const chunk of chunks) {
                const params = new URLSearchParams({ q: chunk, langpair: "sr|en" });
                const response = await fetch(`https://api.mymemory.translated.net/get?${params}`);
                const result = await response.json() as {
                  responseStatus?: number;
                  responseDetails?: string;
                  responseData?: { translatedText?: string };
                };
                if (
                  response.status === 429 ||
                  result.responseStatus === 429 ||
                  /quota|limit|429|daily|free translation/i.test(result.responseDetails ?? "")
                ) {
                  quotaReached = true;
                  break;
                }
                const translated = result.responseData?.translatedText?.trim();
                if (response.ok && result.responseStatus === 200 && translated && translated !== chunk) {
                  translatedChunks.push(translated);
                } else {
                  translatedChunks.push(chunk);
                }
              }
              if (translatedChunks.length) {
                const translated = translatedChunks.join(" ");
                cache[item.source] = translated;
                pending.set(item.node, { source: item.source, translated });
              }
            } catch {
              // MyMemory may be unavailable or out of its free daily quota.
            }
          }
        };
        await Promise.all(Array.from({ length: Math.min(2, apiQueue.length) }, () => translateOne()));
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
        if (original !== undefined) textNode.data = original;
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
  const [lang, setLangState] = useState<Lang>("sr");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "sr") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "sr" ? "sr-Cyrl" : "en";
  }, [lang]);

  useDocumentTranslation(lang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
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
