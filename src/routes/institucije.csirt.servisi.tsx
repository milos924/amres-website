import { createFileRoute } from "@tanstack/react-router";
import { CsirtServicesContent } from "@/components/site/CsirtContent";

export const Route = createFileRoute("/institucije/csirt/servisi")({ component: CsirtServicesContent });
