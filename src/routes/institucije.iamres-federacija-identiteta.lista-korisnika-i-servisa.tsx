import { createFileRoute } from "@tanstack/react-router";

import { SectionSideNav } from "@/components/site/SectionSideNav";
import { iamresFederationLinks } from "@/data/institution-service-sidebar";
import { iamresIdentityDirectoryPage } from "@/data/info-pages";
import { InfoPageContent } from "./info.$slug";

export const Route = createFileRoute("/institucije/iamres-federacija-identiteta/lista-korisnika-i-servisa")({
  component: () => (
    <InfoPageContent
      page={iamresIdentityDirectoryPage}
      rightAside={<SectionSideNav title={{ sr: "иАМРЕС Федерација идентитета", en: "Identity Federation" }} links={iamresFederationLinks} />}
    />
  ),
});
