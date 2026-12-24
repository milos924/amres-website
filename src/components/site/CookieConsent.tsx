import { useCallback, useEffect, useState } from "react";

import { useLang } from "@/lib/i18n";

const STORAGE_KEY = "amres-cookie-consent-v1";
export const OPEN_COOKIE_SETTINGS_EVENT = "amres:open-cookie-settings";

type CookieChoices = {
  necessary: true;
  analytics: boolean;
  preferences: boolean;
};

const rejected: CookieChoices = { necessary: true, analytics: false, preferences: false };
const accepted: CookieChoices = { necessary: true, analytics: true, preferences: true };

export function CookieConsent() {
  const { lang } = useLang();
  const english = lang === "en";
  const [ready, setReady] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState<CookieChoices>(rejected);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<CookieChoices>;
        const choices: CookieChoices = {
          necessary: true,
          analytics: parsed.analytics === true,
          preferences: parsed.preferences === true,
        };
        setDraft(choices);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    const openSettings = () => {
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  const save = useCallback((choices: CookieChoices) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(choices));
    } catch {
      // Consent controls remain usable when browser storage is unavailable.
    }
    setDraft(choices);
    setShowBanner(false);
    setSettingsOpen(false);
  }, []);

  const text = (sr: string, en: string) => english ? en : sr;

  if (!ready) return null;

  return (
    <>
      {showBanner && (
        <section
          aria-label={text("Подешавања колачића", "Cookie settings")}
          className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-3xl border border-border bg-background p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.45)] sm:inset-x-6 sm:bottom-6 sm:p-6"
        >
          <h2 className="text-lg font-semibold text-foreground">{text("Колачићи на овом сајту", "Cookies on this site")}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
            {text(
              "Сајт користи колачиће и сличне технологије. Неопходни колачићи подржавају основне функције, а опционе категорије можете прихватити, одбити или прилагодити.",
              "This site uses cookies and similar technologies. Necessary cookies support core functions; you can accept, reject or customize optional categories.",
            )}
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <button type="button" onClick={() => save(accepted)} className="inline-flex min-h-10 items-center justify-center bg-navy px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-ink">
              {text("Прихвати све колачиће", "Accept all cookies")}
            </button>
            <button type="button" onClick={() => save(rejected)} className="inline-flex min-h-10 items-center justify-center border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-mist">
              {text("Одбиј опционе колачиће", "Reject optional cookies")}
            </button>
            <button type="button" onClick={() => { setDraft(rejected); setSettingsOpen(true); }} className="inline-flex min-h-10 items-center justify-center px-4 py-2 text-sm font-semibold text-navy underline underline-offset-4 hover:text-signal-strong">
              {text("Прилагоди подешавања приватности", "Customize privacy settings")}
            </button>
          </div>
        </section>
      )}

      {settingsOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto bg-ink/55 p-3 sm:items-center sm:p-6">
          <section role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title" className="my-auto w-full max-w-xl border border-border bg-background p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-signal-strong">{text("Privatnost", "Privacy")}</p>
                <h2 id="cookie-settings-title" className="mt-2 text-xl font-semibold text-foreground">{text("Podešavanja kolačića", "Cookie settings")}</h2>
              </div>
              <button type="button" onClick={() => setSettingsOpen(false)} aria-label={text("Затвори", "Close")} className="inline-flex size-9 items-center justify-center border border-border text-lg text-foreground hover:bg-mist">×</button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-body">
              {text("Изаберите које опционе колачиће желите да дозволите. Неопходне технологије су увек укључене.", "Choose which optional cookies to allow. Necessary technologies are always enabled.")}
            </p>
            <div className="mt-5 divide-y border-y border-border">
              <label className="flex items-start justify-between gap-5 py-4">
                <span>
                  <span className="block text-sm font-semibold text-foreground">{text("Неопходни", "Necessary")}</span>
                  <span className="mt-1 block text-sm text-body">{text("Потребни су за основне функције сајта и чување вашег избора.", "Required for core site functions and to store your choice.")}</span>
                </span>
                <input type="checkbox" checked disabled aria-label={text("Неопходни колачићи су увек укључени", "Necessary cookies always enabled")} className="mt-1 size-4 accent-navy" />
              </label>
              <label className="flex cursor-pointer items-start justify-between gap-5 py-4">
                <span>
                  <span className="block text-sm font-semibold text-foreground">{text("Аналитички", "Analytics")}</span>
                  <span className="mt-1 block text-sm text-body">{text("Помажу нам да разумемо коришћење сајта и унапредимо садржај.", "Help us understand site usage and improve its content.")}</span>
                </span>
                <input type="checkbox" checked={draft.analytics} onChange={(event) => setDraft((current) => ({ ...current, analytics: event.target.checked }))} className="mt-1 size-4 accent-navy" />
              </label>
              <label className="flex cursor-pointer items-start justify-between gap-5 py-4">
                <span>
                  <span className="block text-sm font-semibold text-foreground">{text("Функционални", "Functional")}</span>
                  <span className="mt-1 block text-sm text-body">{text("Памте додатне изборе ради прилагођавања коришћења сајта.", "Remember additional choices to personalize your experience.")}</span>
                </span>
                <input type="checkbox" checked={draft.preferences} onChange={(event) => setDraft((current) => ({ ...current, preferences: event.target.checked }))} className="mt-1 size-4 accent-navy" />
              </label>
            </div>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={() => save(draft)} className="inline-flex min-h-10 items-center justify-center bg-navy px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-ink">{text("Сачувај подешавања", "Save settings")}</button>
              <button type="button" onClick={() => save(rejected)} className="inline-flex min-h-10 items-center justify-center border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-mist">{text("Одбиј опционе", "Reject optional")}</button>
              <button type="button" onClick={() => save(accepted)} className="inline-flex min-h-10 items-center justify-center border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-mist">{text("Прихвати све", "Accept all")}</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
