import type { ReactNode } from "react";

import historyText from "@/data/history-content.md?raw";
import historyTextEn from "@/data/history-content.en.md?raw";
import { useLang } from "@/lib/i18n";

function inlineLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    return match ? (
      <a key={index} href={match[2]} target="_blank" rel="noreferrer" className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">
        {match[1]}
      </a>
    ) : part;
  });
}

export function HistoryContent() {
  const { lang } = useLang();
  const blocks = (lang === "en" ? historyTextEn : historyText).trim().split(/\n\s*\n/);

  return (
    <div className="prose-amres max-w-[57.5rem] space-y-5">
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6">
              {lines.map((line) => <li key={line}>{inlineLinks(line.slice(2))}</li>)}
            </ul>
          );
        }
        return <p key={index}>{inlineLinks(lines.join(" "))}</p>;
      })}
    </div>
  );
}
