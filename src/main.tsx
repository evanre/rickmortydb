import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner'
import { router, queryClient } from './router.tsx'

import './styles.css'
import reportWebVitals from './reportWebVitals.ts'

const root = ReactDOM.createRoot(document.getElementById('app')!)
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

reportWebVitals(console.log);
