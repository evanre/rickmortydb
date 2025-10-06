import { Link } from '@tanstack/react-router';
import { Home, AlertCircle } from 'lucide-react';
import { type FC } from 'react';

import { rootRoute } from '@/router';

import { Button } from './ui/button';

export const NotFound: FC = () => {
  return (
    <div className="container mx-auto flex min-h-[60vh] items-center justify-center p-6">
      <div className="space-y-6 text-center">
        <div className="flex justify-center">
          <div className="bg-muted rounded-full p-6">
            <AlertCircle className="text-muted-foreground h-16 w-16" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">404</h1>
          <h2 className="text-muted-foreground text-2xl font-semibold">Page Not Found</h2>
          <p className="text-muted-foreground mx-auto max-w-md">
            The page you&#39;re looking for doesn&#39;t exist or has been moved.
          </p>
        </div>

        <Button asChild>
          <Link to={rootRoute.to} preload={false}>
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
};
