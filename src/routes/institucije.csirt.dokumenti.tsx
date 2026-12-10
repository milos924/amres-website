import { createFileRoute } from "@tanstack/react-router";
import { CsirtDocumentsContent } from "@/components/site/CsirtContent";

export const Route = createFileRoute("/institucije/csirt/dokumenti")({ component: CsirtDocumentsContent });
