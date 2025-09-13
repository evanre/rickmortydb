import { describe, it, expect, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { render } from '../../test/test-utils'
import { CharactersList } from '../CharactersList'

// Mock router functions to avoid router dependency issues in isolated tests
vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router')
  return {
    ...actual,
    useNavigate: vi.fn(() => vi.fn()),
    useSearch: vi.fn(() => ({
      page: 1,
      pageSize: 20,
      name: '',
      status: undefined,
    })),
  }
})

describe('CharactersList', () => {
  it('renders characters list with loading state', async () => {
    render(<CharactersList />)
    
    // Should show loading skeletons initially
    expect(screen.getByRole('heading', { name: /rick & morty characters/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/search characters/i)).toBeInTheDocument()
    
    // Wait for data to load
    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
    })
    
    expect(screen.getByText('Morty Smith')).toBeInTheDocument()
    expect(screen.getByText('Summer Smith')).toBeInTheDocument()
  })

  it('filters characters by name', async () => {
    const user = userEvent.setup()
    render(<CharactersList />)
    
    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
    })
    
    // Type in search input
    const searchInput = screen.getByPlaceholderText(/search characters/i)
    await user.type(searchInput, 'rick')
    
    // Should filter results (though this would need mock server to respond to filtered requests)
    expect(searchInput).toHaveValue('rick')
  })

  it('shows status filter dropdown', async () => {
    render(<CharactersList />)
    
    const statusFilter = screen.getByRole('combobox')
    expect(statusFilter).toBeInTheDocument()
  })

  it('displays page size selector', async () => {
    render(<CharactersList />)
    
    await waitFor(() => {
      expect(screen.getByText('Items per page:')).toBeInTheDocument()
    })
    
    expect(screen.getByDisplayValue('20')).toBeInTheDocument()
  })

  it('shows clear and refresh buttons', async () => {
    render(<CharactersList />)
    
    expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /refresh/i })).toBeInTheDocument()
  })

  it('displays character data in table format', async () => {
    render(<CharactersList />)
    
    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
    })
    
    // Check table headers
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByText('Species')).toBeInTheDocument()
    expect(screen.getByText('Gender')).toBeInTheDocument()
    expect(screen.getByText('Origin')).toBeInTheDocument()
    
    // Check character data
    expect(screen.getByText('Human')).toBeInTheDocument()
    expect(screen.getByText('Male')).toBeInTheDocument()
  })

  it('shows pagination controls when multiple pages exist', async () => {
    render(<CharactersList />)
    
    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
    })
    
    // Check for pagination info
    expect(screen.getByText(/Page \d+ of \d+/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /previous/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument()
  })

  it('displays empty state when no characters found', async () => {
    // This would require mocking the API to return empty results
    render(<CharactersList />)
    
    // In a real scenario, we'd mock the API to return empty results
    // and then check for "No characters found" message
  })
})