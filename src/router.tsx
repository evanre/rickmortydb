import { createRootRouteWithContext, createRouter, createRoute, redirect, stripSearchParams } from '@tanstack/react-router';
import { QueryClient } from '@tanstack/react-query';

import { App } from '@/layout';
import { NotFound, Pending, Error } from '@/components';
import { CharactersIndex, CharactersId } from '@/pages';
import { characterSearchSchema, characterSearchDefaults } from '@/lib/schemas.ts';

const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: App,
  notFoundComponent: NotFound,
  loader: ({ location }) => {
    if (location.pathname === '/') {
      throw redirect({ to: '/characters' })
    }
  }
})


const charactersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'characters',
});

export const charactersIndexRoute = createRoute({
  getParentRoute: () => charactersRoute,
  path: '/',
  component: CharactersIndex,
  validateSearch: characterSearchSchema,
  search: {
    middlewares: [
      stripSearchParams(characterSearchDefaults)
    ],
  }
});

const charactersIdRoute = createRoute({
  getParentRoute: () => charactersRoute,
  path: '$id',
  component: CharactersId,
})

const routeTree = rootRoute.addChildren([
  charactersRoute.addChildren([charactersIndexRoute, charactersIdRoute]),
])

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      retry: 2,
    },
  },
})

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
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}