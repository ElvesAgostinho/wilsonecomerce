import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // Only retry once — avoid the default 3 retries (30+ sec blockage)
        retry: 1,
        retryDelay: 1000,
        // Data is fresh for 5 minutes by default
        staleTime: 1000 * 60 * 5,
        // Keep in cache for 10 minutes after component unmount
        gcTime: 1000 * 60 * 10,
        // Don't refetch on window focus — avoids loops
        refetchOnWindowFocus: false,
      },
    },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Don't mark preloaded data as stale immediately
    defaultPreloadStaleTime: 1000 * 60,
  });

  return router;
};
