import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { Href } from "@/data/navigation";
import { useLang } from "@/lib/i18n";

type Props = {
  href: Href;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  activeClassName?: string;
};

/** Renders the right kind of link (typed internal route or external URL) for a nav Href. */
export function AppLink({ href, className, children, onClick, activeClassName }: Props) {
  const { lang } = useLang();
  const extra = {
    key: lang,
    ...(activeClassName ? { activeProps: { className: activeClassName } } : {}),
  };
  if ("external" in href) {
    return (
      <a href={href.external} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  if ("service" in href) {
    return (
      <Link to="/usluge/$slug" params={{ slug: href.service }} className={className} onClick={onClick} {...extra}>
        {children}
      </Link>
    );
  }
  if ("info" in href) {
    return (
      <Link to="/info/$slug" params={{ slug: href.info }} className={className} onClick={onClick} {...extra}>
        {children}
      </Link>
    );
  }
  if ("news" in href) {
    return (
      <Link to="/vesti/$slug" params={{ slug: href.news }} className={className} onClick={onClick} {...extra}>
        {children}
      </Link>
    );
  }
  return (
    <Link
      to={href.to}
      hash={href.hash}
      className={className}
      onClick={onClick}
      {...extra}
      activeOptions={{ exact: href.to === "/" }}
    >
      {children}
    </Link>
  );
}

export function hrefKey(href: Href) {
  if ("external" in href) return href.external;
  if ("service" in href) return `/usluge/${href.service}`;
  if ("info" in href) return `/info/${href.info}`;
  if ("news" in href) return `/vesti/${href.news}`;
  return href.hash ? `${href.to}#${href.hash}` : href.to;
}
