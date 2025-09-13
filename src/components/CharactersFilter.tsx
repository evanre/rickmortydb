import { FC } from 'react';
import { RefreshCw, RotateCcw, Search } from 'lucide-react';
import { useForm } from '@tanstack/react-form'
import { Input } from '@/components/ui/input.tsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.tsx';
import { Button } from '@/components/ui/button.tsx';
import { useNavigate } from '@tanstack/react-router';

interface CharactersFilterProps {
  isQueryLoading: boolean;
}

export const CharactersFilter: FC<CharactersFilterProps> = ({
  isQueryLoading
}) => {
  const navigate = useNavigate({ from: '/' })

  const form = useForm({
    defaultValues: {
      name: search.name,
      status: search.status ?? 'all',
    },
    onSubmit: async ({ value }) => {
      navigate({
        search: createCleanSearchParams({
          page: 1,
          pageSize: search.pageSize,
          name: value.name,
          status: value.status === 'all' ? undefined : value.status as 'alive' | 'dead' | 'unknown',
        }),
      })
    },
  });

  return (
    <div className="mb-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <form.Field name="name">
          {(field) => (
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => {
                    field.handleChange(e.target.value)
                    navigate({
                      search: createCleanSearchParams({
                        page: 1,
                        pageSize: search.pageSize,
                        name: e.target.value,
                        status: search.status,
                      }),
                    })
                  }}
                  placeholder="Search characters by name..."
                  className="pl-10"
                />
              </div>
            </div>
          )}
        </form.Field>

        <form.Field name="status">
          {(field) => (
            <Select
              value={field.state.value ?? 'all'}
              onValueChange={(value) => {
                const status = value === 'all' ? undefined : value as 'alive' | 'dead' | 'unknown'
                field.handleChange(status ?? 'all')
                navigate({
                  search: createCleanSearchParams({
                    page: 1,
                    pageSize: search.pageSize,
                    name: search.name,
                    status,
                  }),
                })
              }}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="alive">Alive</SelectItem>
                <SelectItem value="dead">Dead</SelectItem>
                <SelectItem value="unknown">Unknown</SelectItem>
              </SelectContent>
            </Select>
          )}
        </form.Field>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Items per page:</span>
          <Select
            value={String(search.pageSize)}
            onValueChange={(value) => {
              const parsed = parseInt(value, 10)
              const pageSize: 10 | 20 | 50 = parsed === 10 ? 10 : parsed === 50 ? 50 : 20
              handlePageSizeChange(pageSize)
            }}
          >
            <SelectTrigger className="w-[80px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleClear}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Clear
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isQueryLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isQueryLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>
    </div>
  )
};