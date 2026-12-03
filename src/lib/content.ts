import { events } from "@/data/events";
import { infoPages } from "@/data/info-pages";
import { news } from "@/data/news";
import { services } from "@/data/services";

/** The public site reads all editable content from the local data modules. */
export function useContent() {
  return {
    events,
    infoPages,
    news,
    services,
  };
}
