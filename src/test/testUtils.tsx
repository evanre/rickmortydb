import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider, createRouter, createMemoryHistory } from '@tanstack/react-router';
import { render as rtlRender, screen, waitFor } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';

import { routeTree } from '@/router';

export function createTestWrapper(initialEntries: string[] = ['/']) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
    },
  });

  const memoryHistory = createMemoryHistory({
    initialEntries,
  });

  const router = createRouter({
    routeTree,
    context: {
      queryClient,
    },
    history: memoryHistory,
  });

  return function TestWrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        {children}
      </QueryClientProvider>
    );
  };
}

export function render(ui: ReactElement, options: { route?: string } = {}) {
  const Wrapper = createTestWrapper(options.route ? [options.route] : ['/']);
  return rtlRender(ui, { wrapper: Wrapper });
}

export async function waitForLoadingToFinish() {
  const { expect } = await import('vitest');
  await waitFor(() => {
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });
}

export * from '@testing-library/react';
export { screen, waitFor };

export { render as default };
