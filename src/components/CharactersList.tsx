import { useQueryClient } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import * as _ from 'lodash-es';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo } from 'react';
import { type Character } from 'rickmortyapi';
import { toast } from 'sonner';

import { useCharactersData, characterQueryOptions } from '@/lib/queries';
import { useFilters } from '@/lib/useFilters';
import { getItemsRange, cn, statusClasses } from '@/lib/utils';
import { charactersIndexRoute } from '@/router';

import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

const columnHelper = createColumnHelper<Character>();

export function CharactersList() {
  const queryClient = useQueryClient();

  const { filters, resetFilters, setFilters } = useFilters(charactersIndexRoute.fullPath);
  const {
    data,
    error,
    isLoading: isQueryLoading,
    isFetching: isQueryFetching,
    refetch,
  } = useCharactersData(filters);

  const handleRefresh = () => {
    void refetch()
      .then(() => {
        return toast.success('Data refreshed');
      })
      .catch(() => {
        return toast.error('Error refreshing data');
      });
  };

  const itemsRange = getItemsRange(filters.page, filters.pageSize, data?.info?.count);

  const columns = useMemo(
    () => [
      columnHelper.accessor('image', {
        header: 'Image',
        cell: ({ getValue, row }) => (
          <img
            src={getValue()}
            alt={row.original.name}
            className="size-12 rounded-full object-cover"
            loading="lazy"
          />
        ),
        meta: {
          className: 'w-24',
        },
      }),
      columnHelper.accessor('name', {
        header: 'Name',
        cell: ({ getValue, row }) => (
          <Link
            to="/character/$id"
            params={{ id: row.original.id }}
            className="text-primary hover:text-primary/80 font-medium hover:underline"
            onMouseEnter={() => {
              void queryClient.prefetchQuery(characterQueryOptions(row.original.id));
            }}
          >
            {getValue()}
          </Link>
        ),
        meta: {
          className: 'w-96',
        },
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: ({ getValue }) => {
          const status = getValue();
          return (
            <span
              className={cn('rounded-full px-2 py-1 text-xs font-medium', statusClasses[status])}
            >
              {_.capitalize(status)}
            </span>
          );
        },
        meta: {
          className: 'w-48',
        },
      }),
      columnHelper.accessor('species', {
        header: 'Species',
        meta: {
          className: 'w-48',
        },
      }),
      columnHelper.accessor('gender', {
        header: 'Gender',
        meta: {
          className: 'w-48',
        },
      }),
      columnHelper.accessor('origin.name', {
        header: 'Origin',
        cell: ({ getValue }) => {
          const origin = getValue();
          return origin === 'unknown' ? 'Unknown' : origin;
        },
      }),
    ],
    [queryClient],
  );

  const table = useReactTable({
    data: data?.results ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: data?.info?.pages ?? 0,
    getRowId: (row) => String(row.id),
  });

  if (error) {
    toast.error('Failed to fetch characters');
    return (
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-red-600">Error Loading Characters</h2>
          <p className="text-muted-foreground mb-4">{error.message}</p>
          <Button onClick={handleRefresh}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      {data && (
        <div className="text-muted-foreground mb-4 text-sm">
          Showing {itemsRange.start} to {itemsRange.end} of {itemsRange.total} characters
          {isQueryFetching && <span className="text-primary ml-2">(Data is fetching)</span>}
        </div>
      )}

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(({ id, headers }) => (
              <TableRow key={id}>
                {headers.map((header) => (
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
            {isQueryLoading ? (
              Array.from({ length: filters.pageSize }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={columns.length}>
                    <Skeleton className="h-12 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : data?.results?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={cell.column.columnDef.meta?.className}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  <div className="space-y-2">
                    <p className="text-muted-foreground">No characters found</p>
                    <Button variant="outline" size="sm" onClick={() => void resetFilters()}>
                      Clear filters
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {data?.info?.pages && data.info.pages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-muted-foreground text-sm">
            Page {filters.page} of {data.info.pages}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                void setFilters({ page: filters.page - 1 });
              }}
              disabled={!data.info.prev}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                void setFilters({ page: filters.page + 1 });
              }}
              disabled={!data.info.next}
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
