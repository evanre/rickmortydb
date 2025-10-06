import { QueryClient, type DefaultOptions as QueryClientConfig } from '@tanstack/react-query';
import {
  createRootRouteWithContext,
  createRoute,
  redirect,
  stripSearchParams,
  type RouterOptions,
  type AnyRoute,
} from '@tanstack/react-router';

import { NotFound, Pending, Error } from '@/components';
import { App } from '@/layout';
import {
  characterSearchSchema,
  characterSearchDefaults,
  characterParamsSchema,
} from '@/lib/schemas';
import { CharactersIndex, CharactersId } from '@/pages';

export const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: App,
  notFoundComponent: NotFound,
  loader: ({ location }) => {
    if (location.pathname === '/') {
      return redirect({ to: '/character', search: {} });
    }
  },
});

export const charactersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'character',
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

export const makeQueryClient = (queryClientConfig: QueryClientConfig = {}): QueryClient =>
  new QueryClient({
    defaultOptions: {
      ...{
        queries: { staleTime: 30_000, retry: 2 },
      },
      ...queryClientConfig,
    },
  });

export const basicRouterConfig = {
  routeTree,
  defaultPendingComponent: Pending,
  defaultErrorComponent: Error,
  defaultPreload: 'intent' as const,
  defaultPreloadStaleTime: 0,
  defaultStructuralSharing: true,
  scrollRestoration: true,
} satisfies Partial<RouterOptions<AnyRoute, 'never', true>>;
