import { createFileRoute } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { HistoryContent } from "@/components/site/HistoryContent";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/hronologija")({
  head: () => ({ meta: pageMeta("Хронологија развоја", "Развој Академске рачунарске мреже Србије од почетка деведесетих година до данас.") }),
  component: Page,
});

function Page() {
  return (
    <AmresPage title="Хронологија развоја">
      <div className="mb-10 flex flex-col-reverse items-center justify-between gap-6 border bg-mist p-6 sm:flex-row sm:p-8">
        <div>
          <p className="eyebrow text-signal-strong">АМРЕС · 1990—данас</p>
          <h2 className="mt-3 max-w-lg text-2xl font-semibold leading-snug text-navy md:text-3xl">Од почетака до савремене дигиталне инфраструктуре</h2>
          <p className="mt-3 max-w-xl text-justify text-sm leading-relaxed text-body">Развој академске рачунарске мреже Србије кроз време.</p>
        </div>
        <img src="/images/history/clock.svg" alt="Илустрација сата која симболизује проток времена" className="size-36 shrink-0 md:size-44" />
      </div>
      <HistoryContent />
    </AmresPage>
  );
}
