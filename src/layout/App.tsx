import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { type FC } from 'react';

import Header from '../components/Header';

export const App: FC = () => {
  return (
    <>
      <div className="bg-background min-h-screen">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
      {process.env.NODE_ENV === 'development' && (
        <>
          <ReactQueryDevtools buttonPosition="top-right" />
          <TanStackRouterDevtools position="bottom-right" />
        </>
      )}
    </>
  );
};
