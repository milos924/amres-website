import type { ReactNode } from "react";

import { PageHeader } from "./PageHeader";
import { SidebarLayout, type Download } from "./SidebarLayout";
import { amresSidebar } from "./sidebars";

/** Shared template for АМРЕС institutional pages (header, breadcrumbs, sidebar). */
export function AmresPage({ title, intro, children, downloads }: { title: string; intro?: string | undefined; children: ReactNode; downloads?: Download[] | undefined }) {
  return (
    <>
      <PageHeader eyebrow="АМРЕС" title={title} intro={intro} crumbs={[{ label: "АМРЕС", href: { to: "/o-nama" } }, { label: title }]} />
      <SidebarLayout groups={amresSidebar} downloads={downloads}>
        {children}
      </SidebarLayout>
    </>
  );
}

export function SimplePage({ title, intro, children }: { title: string; intro?: string | undefined; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={intro} crumbs={[{ label: title }]} />
      <div className="container-site py-14 lg:py-20">{children}</div>
    </>
  );
}
