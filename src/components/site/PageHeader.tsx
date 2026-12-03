import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import type { Href } from "@/data/navigation";

import { AppLink } from "./AppLink";

export type Crumb = { label: string; href?: Href | undefined };

type Props = { title: string; eyebrow?: string | undefined; intro?: ReactNode; crumbs: Crumb[]; aside?: ReactNode; titleClassName?: string };

export function PageHeader({ title, eyebrow, intro, crumbs, aside, titleClassName }: Props) {
  return (
    <section className="relative overflow-hidden border-b bg-mist">
      <div className="pointer-events-none absolute inset-0 grid-lines-light [mask-image:linear-gradient(to_left,black,transparent_75%)]" />
      <div className="container-site relative py-12 md:py-16">
        <nav aria-label="Путања">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <li>
              <Link to="/" className="transition-colors hover:text-navy">
                Почетна
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <ChevronRight className="size-3" aria-hidden="true" />
                {c.href && i < crumbs.length - 1 ? (
                  <AppLink href={c.href} className="transition-colors hover:text-navy">
                    {c.label}
                  </AppLink>
                ) : (
                  <span aria-current={i === crumbs.length - 1 ? "page" : undefined} className={i === crumbs.length - 1 ? "text-foreground" : ""}>
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl animate-rise">
            {eyebrow && <p className="eyebrow mb-4 flex items-center gap-3 text-signal-strong"><span className="h-px w-8 bg-signal-strong" />{eyebrow}</p>}
            <h1 className={titleClassName ?? "text-3xl font-semibold leading-[1.1] md:text-[2.75rem]"}>{title}</h1>
            {intro && <div className="mt-5 text-justify text-[1.05rem] leading-relaxed text-body">{intro}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
