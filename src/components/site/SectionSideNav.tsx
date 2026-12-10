import type { NavLink } from "@/data/navigation";
import { useLang } from "@/lib/i18n";

import { AppLink } from "./AppLink";

type Props = {
  title: { sr: string; en: string };
  links: readonly NavLink[];
};

export function SectionSideNav({ title, links }: Props) {
  const { lang } = useLang();

  return (
    <aside className="self-start border-l-2 border-signal pl-5 lg:sticky lg:top-28">
      <h2 className="eyebrow mb-3 text-navy">{title[lang]}</h2>
      <ul className="space-y-1">
        {links.map((item) => (
          <li key={item.label.sr}>
            <AppLink
              href={item.href}
              className="block rounded-sm px-3 py-2.5 text-sm text-body transition-colors hover:bg-mist hover:text-navy"
            >
              {item.label[lang]}
            </AppLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}
