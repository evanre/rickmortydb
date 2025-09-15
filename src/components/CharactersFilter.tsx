import { useStore } from '@tanstack/react-form';
import * as _ from 'lodash-es';
import { RefreshCw, RotateCcw, Search } from 'lucide-react';
import { useEffect, type FC } from 'react';
import { toast } from 'sonner';

import { useAppForm } from '@/components/form';
import { Button } from '@/components/ui/button';
import { useCharactersData } from '@/lib/queries';
import { CharacterStatus, CharacterGender, PageSize, characterSearchDefaults } from '@/lib/schemas';
import { useFilters } from '@/lib/useFilters';
import { cn } from '@/lib/utils';
import { charactersIndexRoute } from '@/router';

export const CharactersFilter: FC = () => {
  const { filters, resetFilters, setFilters } = useFilters(charactersIndexRoute.fullPath);

  const { isFetching: isQueryFetching, refetch } = useCharactersData(filters);

  const form = useAppForm({
    defaultValues: filters,
  });
  const values = useStore(form.store, (state) => state.values);

  const handleRefresh = () => {
    void refetch()
      .then(() => {
        return toast.success('Data refreshed');
      })
      .catch(() => {
        return toast.error('Error refreshing data');
      });
  };

  useEffect(() => {
    void setFilters(values);
  }, [setFilters, values]);

  useEffect(() => {
    form.reset();
  }, [form, filters]);

  return (
    <form
      className="mb-6 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <form.AppField name="name">
          {(field) => (
            <field.TextField
              wrapperProps={{ className: 'flex-1 relative' }}
              startAdornment={
                <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform" />
              }
              placeholder="Search characters by name..."
              className="pl-10"
              debounceMs={800}
            />
          )}
        </form.AppField>

        <form.AppField name="status">
          {(field) => (
            <field.SelectField
              placeholder="Filter by status"
              anyOptionLabel="Any status"
              options={[
                ...Object.values(CharacterStatus).map((value) => ({
                  label: _.capitalize(value),
                  value,
                })),
              ]}
              className="w-[200px]"
            />
          )}
        </form.AppField>

        <form.AppField name="gender">
          {(field) => (
            <field.SelectField
              placeholder="Filter by gender"
              anyOptionLabel="Any gender"
              options={[
                ...Object.values(CharacterGender).map((value) => ({
                  label: _.capitalize(value),
                  value,
                })),
              ]}
              className="w-[200px]"
            />
          )}
        </form.AppField>
      </div>

      <div className="flex items-center justify-between">
        <form.AppField name="pageSize">
          {(field) => (
            <field.SelectField
              wrapperProps={{ className: 'flex items-center gap-2' }}
              label="Items per page:"
              labelProps={{ className: 'text-muted-foreground m-0 text-sm' }}
              options={[PageSize.SMALL, PageSize.MEDIUM, PageSize.LARGE]}
              className="w-[80px]"
              disabled={isQueryFetching}
            />
          )}
        </form.AppField>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={() => void resetFilters()}
            disabled={_.isEqual(filters, characterSearchDefaults)}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Clear
          </Button>
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={handleRefresh}
            disabled={isQueryFetching}
          >
            <RefreshCw className={cn('mr-2 h-4 w-4', { 'animate-spin': isQueryFetching })} />
            Refresh
          </Button>
        </div>
      </div>
    </form>
  );
};
