import { useQuery, useQueryClient, queryOptions, keepPreviousData } from '@tanstack/react-query';
import { useEffect } from 'react';

import { getCharacters, getCharacter, getEpisode } from '@/lib/api';
import type { CharacterSearchParams } from '@/lib/schemas';

export const queryKeys = {
  characters: (params: CharacterSearchParams) =>
    ['character', params.page, params.pageSize, params.name, params.status, params.gender] as const,
  character: (id: number) => ['character', id] as const,
  episodes: (ids: number[]) => ['episode', ids] as const,
} as const;

const charactersQueryOptions = (params: CharacterSearchParams) =>
  queryOptions({
    queryKey: queryKeys.characters(params),
    queryFn: () => getCharacters(params).then((res) => res.data),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

export const useCharactersData = (params: CharacterSearchParams) => {
  const query = useQuery(charactersQueryOptions(params));
  const queryClient = useQueryClient();

  useEffect(() => {
    const data = query.data;
    if (!query.isSuccess || !data) {
      return;
    }

    if (data.info?.prev) {
      void queryClient.prefetchQuery(charactersQueryOptions({ ...params, page: params.page - 1 }));
    }
    if (data.info?.next) {
      void queryClient.prefetchQuery(charactersQueryOptions({ ...params, page: params.page + 1 }));
    }
  }, [query.data, query.isSuccess, queryClient, params]);

  return query;
};

export const characterQueryOptions = (id: number) =>
  queryOptions({
    queryKey: queryKeys.character(id),
    queryFn: () => getCharacter(id).then((res) => res.data),
    staleTime: 60_1000,
  });

export const useCharacterData = (id: number) => {
  return useQuery(characterQueryOptions(id));
};

export const episodesQueryOptions = (ids: number[]) =>
  queryOptions({
    queryKey: queryKeys.episodes(ids),
    queryFn: () => getEpisode(ids).then((res) => res.data),
    staleTime: 60_1000,
    enabled: ids.length > 0,
  });

export const useEpisodesData = (ids: number[]) => {
  return useQuery(episodesQueryOptions(ids));
};
