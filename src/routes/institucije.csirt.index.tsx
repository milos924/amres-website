import { createFileRoute } from "@tanstack/react-router";
import { CsirtOverviewContent } from "@/components/site/CsirtContent";

export const Route = createFileRoute("/institucije/csirt/")({ component: CsirtOverviewContent });
