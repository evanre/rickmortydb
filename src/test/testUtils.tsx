import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider, createRouter, createMemoryHistory } from '@tanstack/react-router';
import {
  render as rtlRender,
  type RenderOptions,
  renderHook as rtlRenderHook,
  type RenderHookOptions,
} from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { expect } from 'vitest';

import { makeQueryClient, basicRouterConfig } from '@/router';

export function expectToBeDefined<T>(value: T | undefined): asserts value is T {
  expect(value).toBeDefined();
}

interface CreateTestWrapperParams {
  initialEntries?: string[];
  queryClientConfig?: Parameters<typeof makeQueryClient>[0];
}

const createTestWrapper = ({
  initialEntries = ['/character'],
  queryClientConfig = {},
}: CreateTestWrapperParams = {}) => {
  const queryClient = makeQueryClient({
    queries: { retry: false, gcTime: 0, staleTime: 0 },
    ...queryClientConfig,
  });

  const router = createRouter({
    ...basicRouterConfig,
    context: {
      queryClient,
    },
    history: createMemoryHistory({
      initialEntries,
    }),
    origin: 'http://localhost/',
  });

  function TestWrapper({ children }: { children: ReactNode }): ReactElement {
    return (
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        {children}
      </QueryClientProvider>
    );
  }

  return { TestWrapper, router, queryClient };
};

export function render(
  ui: ReactElement,
  wrapperOptions: CreateTestWrapperParams = {},
  options: RenderOptions = {},
) {
  const { TestWrapper, router, queryClient } = createTestWrapper(wrapperOptions);
  const utils = rtlRender(ui, { wrapper: TestWrapper, ...options });
  return { ...utils, router, queryClient };
}
export function renderHook<Result, Props>(
  callback: (props: Props) => Result,
  wrapperOptions: CreateTestWrapperParams = {},
  options: RenderHookOptions<Props> = {},
) {
  const { TestWrapper, router, queryClient } = createTestWrapper(wrapperOptions);
  const utils = rtlRenderHook(callback, { wrapper: TestWrapper, ...options });
  return { ...utils, router, queryClient };
}
