import { useMemo, useState, useEffect } from 'react'
import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { type Character } from 'rickmortyapi'
import { toast } from 'sonner'

import { useCharacters, queryKeys } from '@/lib/queries'
import { RickAndMortyAPI } from '@/lib/api'
import type { CharacterSearchParams } from '@/lib/schemas'
import { Button } from './ui/button'

import { Skeleton } from './ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'
import { CharactersFilter } from './CharactersFilter';

const columnHelper = createColumnHelper<Character>()

function createCleanSearchParams(params: {
  page?: number
  pageSize?: number
  name?: string
  status?: 'alive' | 'dead' | 'unknown'
}) {
  return {
    page: params.page && params.page !== 1 ? params.page : undefined,
    pageSize: params.pageSize && params.pageSize !== 20 ? params.pageSize : undefined,
    name: params.name && params.name.trim() !== '' ? params.name.trim() : undefined,
    status: params.status || undefined,
  }
}

export function CharactersList() {
  const navigate = useNavigate({ from: '/' });
  const rawSearch = useSearch({ from: '/' });
  const queryClient = useQueryClient();
  
  const pageSize: 10 | 20 | 50 = rawSearch.pageSize === 10 ? 10 
    : rawSearch.pageSize === 50 ? 50 
    : 20
  
  const search = {
    page: rawSearch.page || 1,
    pageSize,
    name: rawSearch.name ?? '',
    status: rawSearch.status,
  }
  
  const [nameDebounced, setNameDebounced] = useState(search.name)

  useEffect(() => {
    const timer = setTimeout(() => {
      setNameDebounced(search.name)
    }, 300)

    return () => clearTimeout(timer)
  }, [search.name])

  const searchParams: CharacterSearchParams = {
    page: search.page,
    pageSize: search.pageSize,
    name: nameDebounced,
    status: search.status,
  }

  const {
    data,
    error,
    isLoading: isQueryLoading,
    isPlaceholderData,
    refetch,
  } = useCharacters(searchParams)

  const handleClear = () => {
    form.reset({
      name: '',
      status: 'all',
    })
    navigate({
      search: createCleanSearchParams({
        page: 1,
        pageSize: 20,
        name: '',
        status: undefined,
      }),
    })
  }

  const handleRefresh = () => {
    queryClient.invalidateQueries({
      queryKey: queryKeys.characters(searchParams),
    })
    refetch()
    toast.success('Data refreshed')
  }

  const handlePageChange = (newPage: number) => {
    navigate({
      search: createCleanSearchParams({
        page: newPage,
        pageSize: search.pageSize,
        name: search.name,
        status: search.status,
      }),
    })
  }

  const handlePageSizeChange = (newPageSize: number) => {
    const params = createCleanSearchParams({
      page: 1,
      pageSize: newPageSize,
      name: search.name,
      status: search.status,
    })
    navigate({
      search: params,
    })
  }

  useEffect(() => {
    if (data && search.page > 1) {
      queryClient.prefetchQuery({
        queryKey: queryKeys.characters({
          ...searchParams,
          page: search.page - 1,
        }),
        queryFn: () => RickAndMortyAPI.getCharacters({ ...searchParams, page: search.page - 1 }),
      })
    }
    
    if (data && data.info.next) {
      queryClient.prefetchQuery({
        queryKey: queryKeys.characters({
          ...searchParams,
          page: search.page + 1,
        }),
        queryFn: () => RickAndMortyAPI.getCharacters({ ...searchParams, page: search.page + 1 }),
      })
    }
  }, [data, searchParams, search.page, queryClient])

  const columns = useMemo(
    () => [
      columnHelper.accessor('image', {
        header: 'Image',
        cell: ({ getValue, row }) => (
          <img
            src={getValue()}
            alt={row.original.name}
            className="w-12 h-12 rounded-full object-cover"
            loading="lazy"
          />
        ),
        enableSorting: false,
      }),
      columnHelper.accessor('name', {
        header: 'Name',
        cell: ({ getValue, row }) => (
          <Link
            to="/character/$id"
            params={{ id: row.original.id }}
            className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
            onMouseEnter={() => {
              queryClient.prefetchQuery({
                queryKey: queryKeys.character(row.original.id),
                queryFn: () => RickAndMortyAPI.getCharacter(row.original.id),
              })
            }}
          >
            {getValue()}
          </Link>
        ),
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: ({ getValue }) => {
          const status = getValue()
          const statusColors = {
            alive: 'text-green-600 bg-green-100',
            dead: 'text-red-600 bg-red-100',
            unknown: 'text-gray-600 bg-gray-100',
          }
          return (
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}
            >
              {status}
            </span>
          )
        },
      }),
      columnHelper.accessor('species', {
        header: 'Species',
      }),
      columnHelper.accessor('gender', {
        header: 'Gender',
      }),
      columnHelper.accessor('origin.name', {
        header: 'Origin',
        cell: ({ getValue }) => {
          const origin = getValue()
          return origin === 'unknown' ? 'Unknown' : origin
        },
      }),
    ],
    [queryClient]
  )

  const table = useReactTable({
    data: data?.results ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: data?.info.pages ?? 0,
    getRowId: (row) => `${searchParams.page}-${row.id}`,
  })

  if (error) {
    toast.error('Failed to fetch characters')
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Characters</h2>
          <p className="text-gray-600 mb-4">
            {error instanceof Error ? error.message : 'Something went wrong'}
          </p>
          <Button onClick={handleRefresh}>Try Again</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Rick & Morty Characters</h1>
        <p className="text-gray-600">
          Browse through all the characters from the Rick & Morty universe
        </p>
      </div>

      <CharactersFilter isQueryLoading={isQueryLoading} />

      {data && (
        <div className="mb-4 text-sm text-gray-600">
          Showing {((search.page - 1) * search.pageSize) + 1} to{' '}
          {Math.min(search.page * search.pageSize, data.info.count)} of{' '}
          {data.info.count} characters
          {isPlaceholderData && (
            <span className="ml-2 text-blue-600">(Previous data shown while loading...)</span>
          )}
        </div>
      )}

      <div className="border rounded-lg overflow-hidden" key={`table-${searchParams.page}`}>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="font-medium">
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isQueryLoading && !isPlaceholderData ? (
              Array.from({ length: search.pageSize }).map((_, i) => (
                <TableRow key={i}>
                  {columns.map((_, j) => (
                    <TableCell key={j}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : data?.results?.length ? (
              data.results.map((character) => (
                <TableRow key={`${searchParams.page}-${character.id}`}>
                  <TableCell>
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-12 h-12 rounded-full object-cover"
                      loading="lazy"
                    />
                  </TableCell>
                  <TableCell>
                    <Link
                      to="/character/$id"
                      params={{ id: character.id }}
                      className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {character.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        character.status === 'alive' ? 'text-green-600 bg-green-100' :
                        character.status === 'dead' ? 'text-red-600 bg-red-100' :
                        'text-gray-600 bg-gray-100'
                      }`}
                    >
                      {character.status}
                    </span>
                  </TableCell>
                  <TableCell>{character.species}</TableCell>
                  <TableCell>{character.gender}</TableCell>
                  <TableCell>{character.origin.name === 'unknown' ? 'Unknown' : character.origin.name}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  <div className="space-y-2">
                    <p className="text-gray-500">No characters found</p>
                    {(search.name || search.status) && (
                      <Button variant="outline" size="sm" onClick={handleClear}>
                        Clear filters
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {data && data.info.pages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-600">
            Page {search.page} of {data.info.pages}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(search.page - 1)}
              disabled={search.page <= 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(search.page + 1)}
              disabled={search.page >= data.info.pages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}