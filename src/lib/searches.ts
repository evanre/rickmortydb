import * as _ from 'lodash-es';
import { useMemo } from 'react';

import { characterSearchDefaults, type CharacterSearchParams } from '@/lib/schemas';
import { typedKeys } from '@/lib/utils.ts';
import { charactersIndexRoute } from '@/router';

export const useCharactersSearch = (timeoutMs = 800) => {
  const rawSearch = charactersIndexRoute.useSearch();

  const navigate = charactersIndexRoute.useNavigate();

  const debouncedNavigate = useMemo(
    () =>
      _.debounce((search: CharacterSearchParams) => {
        void navigate({ search, replace: true });
      }, timeoutMs),
    [navigate, timeoutMs],
  );

  const searchCurrent: CharacterSearchParams = useMemo(() => {
    const filtered = _.pick(rawSearch, typedKeys(characterSearchDefaults));
    return _.defaults(filtered, characterSearchDefaults);
  }, [rawSearch]);

  return { searchCurrent, searchDefaults: characterSearchDefaults, navigate, debouncedNavigate };
};
