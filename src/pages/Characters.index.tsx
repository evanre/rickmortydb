import { type FC } from 'react';

import { CharactersFilter, CharactersList } from '@/components';

export const CharactersIndex: FC = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="mb-2 text-3xl font-bold">Rick & Morty Characters</h1>
        <p className="text-muted-foreground">
          Browse through all the characters from the Rick & Morty universe
        </p>
      </div>

      <CharactersFilter />

      <CharactersList />
    </div>
  );
};
