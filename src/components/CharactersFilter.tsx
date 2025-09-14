import { useStore } from '@tanstack/react-form';
import * as _ from 'lodash-es';
import { RefreshCw, RotateCcw, Search } from 'lucide-react';
import { useEffect, type FC } from 'react';

import { useAppForm } from '@/components/form';
import { Button } from '@/components/ui/button.tsx';
import { CharacterStatus, PageSize } from '@/lib/schemas';
import { useCharactersSearch } from '@/lib/searches';
import { cn } from '@/lib/utils';

export const CharactersFilter: FC = () => {
  const { searchCurrent, searchDefaults, navigate, debouncedNavigate } = useCharactersSearch();

  const form = useAppForm({
    defaultValues: searchCurrent,
    onSubmit: ({ value }) => {
      if (_.isEqual(value, searchCurrent)) {
        return;
      }
      const next = { ...value, page: 1 };

      if (next.name !== searchCurrent.name) {
        debouncedNavigate(next);
      } else {
        void navigate({ search: next, replace: true });
      }
    },
  });
  const values = useStore(form.store, (state) => state.values);

  const isQueryLoading = false;

  useEffect(() => {
    void form.handleSubmit(values);
  }, [form, values]);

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
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              }
              placeholder="Search characters by name..."
              className="pl-10"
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
      </div>

      <div className="flex items-center justify-between">
        <form.AppField name="pageSize">
          {(field) => (
            <field.SelectField
              wrapperProps={{ className: 'flex items-center gap-2' }}
              label="Items per page:"
              labelProps={{ className: 'text-sm text-gray-600 m-0' }}
              options={[PageSize.SMALL, PageSize.MEDIUM, PageSize.LARGE]}
              className="w-[80px]"
            />
          )}
        </form.AppField>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={() => {
              form.reset(searchDefaults);
              void form.handleSubmit();
            }}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Clear
          </Button>
          <Button variant="outline" size="sm" type="button" disabled={isQueryLoading}>
            <RefreshCw className={cn('mr-2 h-4 w-4', { 'animate-spin': isQueryLoading })} />
            Refresh
          </Button>
        </div>
      </div>
    </form>
  );
};
