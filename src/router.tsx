import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { amresUrlRewrites } from "./lib/amres-url-rewrites";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    rewrite: amresUrlRewrites,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
