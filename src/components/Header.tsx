import { Link } from '@tanstack/react-router';

import { ThemeToggle } from '@/components';

export default function Header() {
  return (
    <header className="bg-background border-b">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <Link
            to="/"
            preload={false}
            className="text-primary hover:text-primary/80 text-2xl font-bold transition-colors"
          >
            🛸 Rick & Morty DB
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
