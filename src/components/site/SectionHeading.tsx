import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  index?: string;
  eyebrow: string;
  title: string;
  text?: string;
  action?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({ index, eyebrow, title, text, action, tone = "light", className }: Props) {
  const onDark = tone === "dark";
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <p className={cn("eyebrow flex items-center gap-3", onDark ? "text-signal" : "text-signal-strong")}>
          {index && <span className={onDark ? "text-ink-muted" : "text-muted-foreground"}>{index}</span>}
          <span className={cn("h-px w-8", onDark ? "bg-signal" : "bg-signal-strong")} />
          {eyebrow}
        </p>
        <h2 className={cn("mt-4 text-3xl font-semibold leading-tight md:text-[2.4rem]", onDark && "text-ink-foreground")}>{title}</h2>
        {text && <p className={cn("mt-4 text-[1.05rem] leading-relaxed", onDark ? "text-ink-muted" : "text-body")}>{text}</p>}
      </div>
      {action}
    </div>
  );
}
