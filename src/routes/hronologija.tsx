import { createFileRoute } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { HistoryContent } from "@/components/site/HistoryContent";
import { pageMeta } from "@/lib/seo";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/hronologija")({
  head: () => ({ meta: pageMeta("Хронологија развоја", "Развој Академске рачунарске мреже Србије од почетка деведесетих година до данас.") }),
  component: Page,
});

function Page() {
  const { t } = useLang();
  return (
    <AmresPage title="Хронологија развоја">
      <div className="mb-10 flex flex-col-reverse items-center justify-between gap-6 border bg-mist p-6 sm:flex-row sm:p-8">
        <div>
          <p className="eyebrow text-signal-strong">{t("АМРЕС · 1990—данас")}</p>
          <h2 className="mt-3 max-w-lg text-2xl font-semibold leading-snug text-navy md:text-3xl">{t("Од почетака до савремене дигиталне инфраструктуре")}</h2>
          <p className="mt-3 max-w-xl text-justify text-sm leading-relaxed text-body">{t("Развој академске рачунарске мреже Србије кроз време.")}</p>
        </div>
        <img src="/images/history/clock.svg" alt={t("Илустрација сата која симболизује проток времена")} className="size-36 shrink-0 md:size-44" />
      </div>
      <HistoryContent />
    </AmresPage>
  );
}
