import { createFileRoute } from "@tanstack/react-router";

import { iamresIdentityDirectoryPage } from "@/data/info-pages";
import { InfoPageContent } from "./info.$slug";

export const Route = createFileRoute("/institucije/iamres-federacija-identiteta/lista-korisnika-i-servisa")({
  component: () => <InfoPageContent page={iamresIdentityDirectoryPage} />,
});
