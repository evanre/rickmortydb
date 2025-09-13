import { QueryClient } from '@tanstack/react-query';
import {
  createRootRouteWithContext,
  createRouter,
  createRoute,
  redirect,
  stripSearchParams,
} from '@tanstack/react-router';

import { NotFound, Pending, Error } from '@/components';
import { App } from '@/layout';
import {
  characterSearchSchema,
  characterSearchDefaults,
  characterParamsSchema,
} from '@/lib/schemas.ts';
import { CharactersIndex, CharactersId } from '@/pages';

export const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: App,
  notFoundComponent: NotFound,
  loader: ({ location }) => {
    if (location.pathname === '/') {
      return redirect({ to: '/characters', search: characterSearchDefaults });
    }
  },
});

export const charactersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'characters',
});

export const charactersIndexRoute = createRoute({
  getParentRoute: () => charactersRoute,
  path: '/',
  component: CharactersIndex,
  validateSearch: characterSearchSchema,
  search: {
    middlewares: [stripSearchParams(characterSearchDefaults)],
  },
});

export const charactersIdRoute = createRoute({
  getParentRoute: () => charactersRoute,
  path: '$id',
  component: CharactersId,
  params: characterParamsSchema,
});

export const routeTree = rootRoute.addChildren([
  charactersRoute.addChildren([charactersIndexRoute, charactersIdRoute]),
]);

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      retry: 2,
    },
  },
});

export const router = createRouter({
  routeTree,
  context: {
    queryClient,
  },
  defaultPendingComponent: Pending,
  defaultErrorComponent: Error,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  defaultStructuralSharing: true,
  scrollRestoration: true,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
