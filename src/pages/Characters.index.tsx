import { useMemo, FC } from 'react';
import { pick, defaults } from 'lodash';
// import { CharactersFilter } from '@/components';
// import { useCharacters, queryKeys } from '@/lib/queries'
import { characterSearchDefaults } from '@/lib/schemas';
import { charactersIndexRoute } from '@/router';
import { typedKeys } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useCharacters } from '@/lib/queries.ts';

export const CharactersIndex: FC = () => {
  const navigate = charactersIndexRoute.useNavigate();
  const rawSearch = charactersIndexRoute.useSearch();
  const queryClient = useQueryClient();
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
  } = useCharacters(search)

  console.log('Search params:', data);

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Rick & Morty Characters</h1>
        <p className="text-gray-600">
          Browse through all the characters from the Rick & Morty universe
        </p>
      </div>

      {/*<CharactersFilter isQueryLoading={true}/>*/}
    </div>
  );
};