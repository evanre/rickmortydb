import { pick, defaults } from 'lodash';
import { useMemo, type FC } from 'react';

import { useCharacters } from '@/lib/queries';
// import { CharactersFilter } from '@/components';
// import { useCharacters, queryKeys } from '@/lib/queries'
import { characterSearchDefaults } from '@/lib/schemas';
import { typedKeys } from '@/lib/utils';
import { charactersIndexRoute } from '@/router';

export const CharactersIndex: FC = () => {
  const rawSearch = charactersIndexRoute.useSearch();
  const search = useMemo(() => {
    const filtered = pick(rawSearch, typedKeys(characterSearchDefaults));
    return defaults(filtered, characterSearchDefaults);
  }, [rawSearch]);

  const {
    data,
    error,
    isLoading: isQueryLoading,
    isPlaceholderData,
    refetch,
  } = useCharacters(search);

  console.log('Search params:', data);

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="mb-2 text-3xl font-bold">Rick & Morty Characters</h1>
        <p className="text-gray-600">
          Browse through all the characters from the Rick & Morty universe
        </p>
      </div>

      {/*<CharactersFilter isQueryLoading={true}/>*/}
    </div>
  );
};
