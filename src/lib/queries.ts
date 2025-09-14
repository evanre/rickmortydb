import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { getCharacters, getCharacter } from 'rickmortyapi';

import type { CharacterSearchParams } from '@/lib/schemas';

export const queryKeys = {
  characters: (params: CharacterSearchParams) =>
    ['characters', params.page, params.pageSize, params.name, params.status] as const,
  character: (id: number) => ['character', id] as const,
} as const;

export const useCharactersData = (params: CharacterSearchParams) => {
  return useQuery({
    queryKey: queryKeys.characters(params),
    queryFn: () => getCharacters(params),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};

export const useCharacter = (id: number) => {
  return useQuery({
    queryKey: queryKeys.character(id),
    queryFn: () => getCharacter(id),
    staleTime: 60 * 1000,
  });
};
