import { Link } from '@tanstack/react-router';

import { ThemeToggle } from '@/components';

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <Link
            to="/"
            search={{
              page: undefined,
              pageSize: undefined,
              name: undefined,
              status: undefined,
            }}
            className="text-2xl font-bold text-green-600 transition-colors hover:text-green-700"
          >
            🛸 Rick & Morty DB
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
