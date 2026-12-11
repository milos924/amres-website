import { createFileRoute } from "@tanstack/react-router";

import { SectionSideNav } from "@/components/site/SectionSideNav";
import { iamresFederationLinks, institutionServiceSidebar } from "@/data/institution-service-sidebar";
import { iamresIdentityProviderPage } from "@/data/info-pages";
import { InfoPageContent } from "./info.$slug";

export const Route = createFileRoute("/institucije/iamres-federacija-identiteta/davaoci-identiteta")({
  component: () => (
    <InfoPageContent
      page={iamresIdentityProviderPage}
      groups={institutionServiceSidebar}
      rightAside={<SectionSideNav title={{ sr: "иАМРЕС Федерација идентитета", en: "Identity Federation" }} links={iamresFederationLinks} />}
    />
  ),
});
