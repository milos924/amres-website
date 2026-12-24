import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { ServiceCatalog } from "@/components/site/ServiceCatalog";
import { pageMeta } from "@/lib/seo";
import { serviceSteps } from "@/data/service-catalog";

export const Route = createFileRoute("/usluge-za-institucije")({
  head: () => ({
    meta: pageMeta(
      "Услуге за институције",
      "Каталог АМРЕС услуга за образовне и научноистраживачке институције: повезивање, DNS, домени, сертификати, CSIRT, иАМРЕС и друге.",
    ),
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Институције"
        title="Услуге за институције"
        intro="Комплетан каталог услуга које АМРЕС пружа образовним и научно-истраживачким институцијама – од физичког повезивања до сигурности и колаборације."
        crumbs={[{ label: "Институције" }, { label: "Услуге за институције" }]}
      />
      <ServiceCatalog
        audience="institucije"
        steps={serviceSteps.institucije}
        showSteps={false}
      />
    </>
  );
}
