import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

import type { Href } from "@/data/navigation";

export function useNavigateHref() {
  const navigate = useNavigate();
  return useCallback(
    (href: Href) => {
      if ("external" in href) {
        window.open(href.external, "_blank", "noopener,noreferrer");
      } else if ("service" in href) {
        void navigate({ to: "/usluge/$slug", params: { slug: href.service } });
      } else if ("info" in href) {
        void navigate({ to: "/info/$slug", params: { slug: href.info } });
      } else if ("news" in href) {
        void navigate({ to: "/vesti/$slug", params: { slug: href.news } });
      } else {
        void navigate({ to: href.to });
      }
    },
    [navigate],
  );
}
