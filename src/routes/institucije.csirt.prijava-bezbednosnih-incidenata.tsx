import { createFileRoute } from "@tanstack/react-router";
import { CsirtIncidentContent } from "@/components/site/CsirtContent";

export const Route = createFileRoute("/institucije/csirt/prijava-bezbednosnih-incidenata")({ component: CsirtIncidentContent });
