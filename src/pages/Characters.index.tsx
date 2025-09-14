import { type FC } from 'react';

import { CharactersFilter } from '@/components';
// import { useCharacters, queryKeys } from '@/lib/queries'
// import { useCharactersData } from '@/lib/queries';
// import { useCharactersSearch } from '@/lib/searches';

export const CharactersIndex: FC = () => {
  // const {
  //   data,
  //   error,
  //   isLoading: isQueryLoading,
  //   isPlaceholderData,
  //   refetch,
  // } = useCharactersData(search);

  // console.log('Search params:', data);

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="mb-2 text-3xl font-bold">Rick & Morty Characters</h1>
        <p className="text-gray-600">
          Browse through all the characters from the Rick & Morty universe
        </p>
      </div>

      <CharactersFilter />
    </div>
  );
};
