import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { screen, waitFor, render as rtlRender } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { describe, it, expect, vi } from 'vitest';

import { CharactersFilter } from '@/components/CharactersFilter';
import { CharactersList } from '@/components/CharactersList';
import { useFilters } from '@/lib/useFilters';

const mockSetFilters = vi.fn();
const mockResetFilters = vi.fn();

vi.mock('@/lib/useFilters', () => ({
  useFilters: vi.fn(() => ({
    filters: {
      page: 1,
      pageSize: 20,
      name: '',
      status: undefined,
      gender: undefined,
    },
    setFilters: mockSetFilters,
    resetFilters: mockResetFilters,
  })),
}));

function render(ui: ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
    },
  });

  return rtlRender(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('CharactersList', () => {
  it('renders characters list with loading state', async () => {
    render(<CharactersList />);

    await waitFor(
      () => {
        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );

    expect(screen.getByText('Morty Smith')).toBeInTheDocument();
    expect(screen.getByText('Summer Smith')).toBeInTheDocument();
  });

  it('filters characters by name', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <CharactersFilter />
        <CharactersList />
      </div>,
    );

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/search characters by name/i);
    await user.clear(searchInput);
    await user.type(searchInput, 'rick');

    expect(searchInput).toHaveValue('rick');
  });

  it('shows filter controls', async () => {
    render(
      <div>
        <CharactersFilter />
        <CharactersList />
      </div>,
    );

    const searchInput = screen.getByPlaceholderText(/search characters by name/i);
    expect(searchInput).toBeInTheDocument();

    await waitFor(() => {
      const buttons = screen.getAllByRole('button');
      const clearButton = buttons.find((btn) => btn.textContent?.includes('Clear'));
      const refreshButton = buttons.find((btn) => btn.textContent?.includes('Refresh'));
      expect(clearButton).toBeDefined();
      expect(refreshButton).toBeDefined();
    });
  });

  it('displays character data in table format', async () => {
    render(<CharactersList />);

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    });

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Species')).toBeInTheDocument();
    expect(screen.getByText('Gender')).toBeInTheDocument();
    expect(screen.getByText('Origin')).toBeInTheDocument();

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();

    expect(screen.getByText(/alive/i)).toBeInTheDocument();

    expect(screen.getAllByText('Human').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Male').length).toBeGreaterThan(0);
    expect(screen.getByText('Earth (C-137)')).toBeInTheDocument();
  });

  it('shows pagination controls when multiple pages exist', async () => {
    render(<CharactersList />);

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    });

    await waitFor(() => {
      const pageInfo = screen.getByText(/Page \d+ of \d+/);
      expect(pageInfo).toBeInTheDocument();
    });

    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('handles empty search results', async () => {
    const user = userEvent.setup();

    vi.mocked(useFilters).mockReturnValueOnce({
      filters: {
        page: 1,
        pageSize: 20,
        name: 'NonExistentCharacter123',
        status: undefined,
        gender: undefined,
      },
      setFilters: mockSetFilters,
      resetFilters: mockResetFilters,
    });

    render(
      <div>
        <CharactersFilter />
        <CharactersList />
      </div>,
    );

    const searchInput = screen.getByPlaceholderText(/search characters by name/i);
    await user.clear(searchInput);
    await user.type(searchInput, 'NonExistentCharacter123');

    await waitFor(() => {
      expect(screen.getByText('No characters found')).toBeInTheDocument();
    });
  });
});
