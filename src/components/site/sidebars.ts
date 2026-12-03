import { amresExtraLinks, amresLinks, endUserColumns, institutionColumns } from "@/data/navigation";

import type { SidebarGroup } from "./SidebarLayout";

export const amresSidebar: SidebarGroup[] = [
  { title: "АМРЕС", links: amresLinks },
  { title: "Додатне странице", links: amresExtraLinks },
];

export const institutionSidebar: SidebarGroup[] = [
  { title: "Институције", links: institutionColumns[0]!.links },
];

export const endUserSidebar: SidebarGroup[] = [
  { title: "Крајњи корисници", links: endUserColumns[0]!.links },
];
