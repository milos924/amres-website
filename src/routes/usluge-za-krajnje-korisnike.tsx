import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { ServiceCatalog } from "@/components/site/ServiceCatalog";
import { pageMeta } from "@/lib/seo";
import { serviceSteps } from "@/data/service-catalog";

export const Route = createFileRoute("/usluge-za-krajnje-korisnike")({
  head: () => ({
    meta: pageMeta(
      "Услуге за крајње кориснике",
      "АМРЕС услуге за студенте, наставнике и истраживаче: eduroam, VPN, веб-прокси, веб-конференције, FileSender и eLearning.",
    ),
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Крајњи корисници"
        title="Услуге за крајње кориснике"
        intro="Студенти, ђаци, наставници и истраживачи користе АМРЕС услуге бесплатно, преко налога своје матичне институције."
        crumbs={[{ label: "Крајњи корисници" }, { label: "Услуге за крајње кориснике" }]}
      />
      <ServiceCatalog
        audience="krajnji"
        steps={serviceSteps.krajnji}
        showSteps={false}
      />
    </>
  );
}
