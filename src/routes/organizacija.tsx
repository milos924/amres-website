import { createFileRoute } from "@tanstack/react-router";

import { AmresPage } from "@/components/site/ContentPage";
import { pageMeta } from "@/lib/seo";
import { amresBoards, amresSectors, employeeStats, organizationIntro } from "@/data/organization";
import { englishOrganization } from "@/data/locales/en";
import { useLang } from "@/lib/i18n";
import { serbianLatin } from "@/lib/serbian";

export const Route = createFileRoute("/organizacija")({
  head: () => ({ meta: pageMeta("Организација АМРЕС", "Органи АМРЕС-а, сектори и број и структура запослених у 2026. години.") }),
  component: Page,
});

function Page() {
  const { lang } = useLang();
  const english = lang === "en";
  return (
    <AmresPage title={english ? englishOrganization.title : "Организација АМРЕС"}>
      <p className="mb-8 max-w-4xl text-justify leading-relaxed text-body">
        {english ? englishOrganization.intro : organizationIntro.text}{" "}
        <a href={organizationIntro.resolutionUrl} target="_blank" rel="noreferrer" className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">
          {english ? englishOrganization.resolution : organizationIntro.resolutionLabel}
        </a>
      </p>
      <div className="grid max-w-4xl gap-6 md:grid-cols-3">
        {amresBoards.map((b) => (
          <section key={b.title} className="border p-6">
            <h2 className="eyebrow text-navy">{english ? englishOrganization.boards[amresBoards.indexOf(b)] : b.title}</h2>
            {b.lead && <p className="mt-4 text-sm font-semibold text-foreground">{english ? `${englishOrganization.boardPresident} ${serbianLatin(b.lead.split(":").slice(1).join(":").trim())}` : b.lead}</p>}
            <ul className="mt-4 space-y-2 text-sm text-body">
              {b.members.map((m) => <li key={m}>{english ? serbianLatin(m) : m}</li>)}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-14 max-w-4xl text-justify leading-relaxed text-body">{english ? englishOrganization.sectorsIntro : organizationIntro.sectorsIntro}</p>
      <ul className="mt-6 grid max-w-4xl gap-px border bg-border md:grid-cols-3">
        {amresSectors.map((s, i) => (
          <li key={s} className="bg-mist p-6">
            <span className="font-mono text-sm text-signal-strong">0{i + 1}</span>
            <p className="mt-2 font-medium text-foreground">{english ? englishOrganization.sectors[i] : s}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-4xl text-justify leading-relaxed text-body">
        {english ? englishOrganization.regulationIntro : organizationIntro.regulationIntro}{" "}
        <a href={organizationIntro.regulationUrl} target="_blank" rel="noreferrer" className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">
          {english ? englishOrganization.regulation : organizationIntro.regulationLabel}
        </a>.
      </p>

      <section className="mt-16" aria-labelledby="zaposleni-2026">
        <h2 id="zaposleni-2026" className="max-w-5xl text-2xl font-semibold leading-snug">{english ? englishOrganization.employeesTitle : employeeStats.title}</h2>
        <div className="mt-6 overflow-x-auto border">
          <table className="min-w-[1500px] border-collapse text-left text-sm">
            <thead className="bg-mist align-bottom">
              <tr>
                {employeeStats.headers.map((header, index) => (
                  <th key={header} scope="col" className="max-w-56 border-b p-4 font-semibold text-foreground">{english ? englishOrganization.employeeHeaders[index] ?? header : header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employeeStats.rows.map((row, rowIndex) => (
                <tr key={row[0]} className={row[0] === "УКУПНО" ? "bg-mist font-semibold" : "odd:bg-background even:bg-mist/50"}>
                  {row.map((cell, index) => (
                    index === 0
                      ? <th key={index} scope="row" className="whitespace-nowrap border-b p-4 text-foreground">{english ? englishOrganization.qualification[rowIndex] ?? cell : cell}</th>
                      : <td key={index} className="border-b p-4 text-body">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AmresPage>
  );
}
