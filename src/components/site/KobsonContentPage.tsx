import { Fragment } from "react";

import { AppLink } from "@/components/site/AppLink";
import { PageHeader } from "@/components/site/PageHeader";
import { SidebarLayout, type SidebarGroup } from "@/components/site/SidebarLayout";
import { kobsonLogo } from "@/data/kobson";
import { institutionServiceSidebar } from "@/data/institution-service-sidebar";
import { endUserSidebar } from "@/components/site/sidebars";

export type KobsonPageContent = {
  title: string;
  paragraphs: readonly string[];
  list: readonly string[];
  warning: string;
};

export function KobsonContentPage({ content, endUser = false }: { content: KobsonPageContent; endUser?: boolean }) {
  const english = content.title === "KoBSON";
  const eyebrow = english
    ? endUser ? "End users · Services" : "Institutions · Services"
    : endUser ? "Крајњи корисници · Услуге" : "Институције · Услуге";
  const section = english ? (endUser ? "End users" : "Institutions") : (endUser ? "Крајњи корисници" : "Институције");
  const groups: SidebarGroup[] = endUser ? endUserSidebar : institutionServiceSidebar;

  return (
    <>
      <PageHeader eyebrow={eyebrow} title={content.title} crumbs={[{ label: section }, { label: content.title }]} />
      <SidebarLayout
        groups={groups}
        layoutClassName="container-site grid gap-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)_15rem] lg:gap-6 lg:py-20"
      >
        <article className="prose-amres min-w-0 w-full max-w-[57.5rem]" lang={english ? "en" : undefined}>
          <figure className="mb-8">
            <img src={kobsonLogo} alt={english ? "KoBSON logo" : "КоБСОН лого"} className="h-auto max-w-full object-contain" />
          </figure>
          {content.paragraphs.map((paragraph, index) => <p key={`paragraph-${index}`}>{renderInline(paragraph)}</p>)}
          <ul>
            {content.list.map((item, index) => <li key={`item-${index}`}>{renderInline(item)}</li>)}
          </ul>
          <p className="mt-8 border-l-4 border-signal bg-mist px-5 py-4">{renderInline(content.warning)}</p>
        </article>
      </SidebarLayout>
    </>
  );
}

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link?.[1] && link[2]) {
      const [, label, href] = link;
      if (href === "/institucije/veb-proksi") {
        return <AppLink key={index} href={{ to: "/institucije/veb-proksi" }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
      }
      if (href === "/institucije/vpn") {
        return <AppLink key={index} href={{ service: "vpn" }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
      }
      const serviceSlug = href.match(/^\/usluge\/([^/#]+)$/)?.[1];
      if (serviceSlug) {
        return <AppLink key={index} href={{ service: serviceSlug }} className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</AppLink>;
      }
      return <a key={index} href={href} target="_blank" rel="noreferrer" className="font-medium text-navy underline underline-offset-4 hover:text-signal-strong">{label}</a>;
    }

    return part.split(/(\*\*[^*]+\*\*)/g).map((inline, inlineIndex) => (
      inline.startsWith("**") && inline.endsWith("**")
        ? <strong key={`${index}-${inlineIndex}`}>{inline.slice(2, -2)}</strong>
        : <Fragment key={`${index}-${inlineIndex}`}>{inline}</Fragment>
    ));
  });
}
