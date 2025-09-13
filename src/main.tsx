import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import { Toaster } from '@/components/ui/sonner';

import reportWebVitals from './reportWebVitals.ts';
import './styles.css';
import { router, queryClient } from './router.tsx';

const container = document.getElementById('app');
if (!container) {
  throw new Error('Root element "#app" not found');
}

const root = ReactDOM.createRoot(container);
root.render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <RouterProvider router={router} />
        <Toaster />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);

// eslint-disable-next-line no-console
reportWebVitals(console.log);
