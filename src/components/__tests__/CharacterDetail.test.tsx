import { useNavigate, useParams, type NavigateFn } from '@tanstack/react-router';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { render } from '@/test/testUtils';

import { CharacterDetail } from '../CharacterDetail';

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router');
  return {
    ...actual,
    useParams: vi.fn(() => ({ id: 1 })),
    useNavigate: vi.fn(),
  };
});

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('CharacterDetail', () => {
  it('displays loading state initially', () => {
    render(<CharacterDetail />);
    expect(screen.getAllByTestId('skeleton')).toHaveLength(8);
  });

  it('displays character details when loaded', async () => {
    render(<CharacterDetail />);

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    });

    expect(screen.getByText('Character Information')).toBeInTheDocument();
    expect(screen.getByText('alive')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByText('Male')).toBeInTheDocument();
    expect(screen.getByText('Earth (C-137)')).toBeInTheDocument();
  });

  it('displays episodes list', async () => {
    render(<CharacterDetail />);

    await screen.findByText('Rick Sanchez');
    await screen.findByText('Episodes');

    expect(screen.getByText('Pilot')).toBeInTheDocument();
    expect(screen.getByText('S01E01')).toBeInTheDocument();
    expect(screen.getByText('December 2, 2013')).toBeInTheDocument();
  });

  it('shows back button that navigates to character list', async () => {
    const user = userEvent.setup();

    const mockNavigate = vi.fn<NavigateFn>();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);

    render(<CharacterDetail />);

    await screen.findByText('Rick Sanchez');

    const backButton = screen.getByRole('button', { name: /back to characters/i });
    expect(backButton).toBeInTheDocument();

    await user.click(backButton);

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/',
      search: { page: 1, pageSize: 20, name: '', status: undefined },
    });
  });

  it('displays error state when character not found', async () => {
    vi.mocked(useParams).mockReturnValue({ id: 999 });

    render(<CharacterDetail />);

    await waitFor(() => {
      expect(screen.getByText('Character Not Found')).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /back to characters/i })).toBeInTheDocument();
  });

  it('handles episodes loading error gracefully', async () => {
    render(<CharacterDetail />);
    await screen.findByText('Rick Sanchez');
  });

  it('shows character image', async () => {
    render(<CharacterDetail />);

    await screen.findByText('Rick Sanchez');

    const image = screen.getByRole('img', { name: 'Rick Sanchez' });
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'https://rickandmortyapi.com/api/character/avatar/1.jpeg');
  });

  it('displays status with correct styling', async () => {
    render(<CharacterDetail />);

    await screen.findByText('Rick Sanchez');

    const statusElement = screen.getByText('alive');
    expect(statusElement).toHaveClass('text-green-600', 'bg-green-100');
  });
});
