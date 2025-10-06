import { QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import { Toaster } from '@/components/ui/sonner';

import reportWebVitals from './reportWebVitals';
import { makeQueryClient, basicRouterConfig } from './router';
import './styles.css';

const queryClient = makeQueryClient();

export const router = createRouter({
  ...basicRouterConfig,
  context: { queryClient },
});

const container = document.getElementById('app');
if (!container) {
  throw new Error('Root element "#app" not found');
}

const root = ReactDOM.createRoot(container);

function renderApp() {
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="rickmorty-theme"
          enableColorScheme
        >
          <RouterProvider router={router} />
          <Toaster />
        </ThemeProvider>
      </QueryClientProvider>
    </StrictMode>,
  );
}

void (async () => {
  if (import.meta.env.DEV) {
    try {
      const { worker } = await import('@/mocks/browser');
      await worker.start();
    } catch (e) {
      console.warn('MSW failed to start, continuing without mocks.', e);
    }
  }
  renderApp();
})();

// eslint-disable-next-line no-console
void reportWebVitals(console.log);

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
