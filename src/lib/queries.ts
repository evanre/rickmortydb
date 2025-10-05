import { useQuery, useQueryClient, queryOptions, keepPreviousData } from '@tanstack/react-query';
import { useEffect } from 'react';
import { getCharacter, getEpisode } from 'rickmortyapi';

import { getCharactersPerPage } from '@/lib/api';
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
    queryFn: async () => {
      const res = await getCharactersPerPage(params);
      if (res.status !== 200) {
        throw new Error(res.statusMessage);
      }

      return res.data;
    },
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
    queryFn: async () => {
      const res = await getCharacter(id);

      if (res.status !== 200) {
        throw new Error(res.statusMessage);
      }

      return res.data;
    },
    staleTime: 60_1000,
  });

export const useCharacterData = (id: number) => {
  return useQuery(characterQueryOptions(id));
};

export const episodesQueryOptions = (ids: number[]) =>
  queryOptions({
    queryKey: queryKeys.episodes(ids),
    queryFn: async () => {
      const res = await getEpisode(ids);

      if (res.status !== 200) {
        throw new Error(res.statusMessage);
      }

      return res.data;
    },
    staleTime: 60_1000,
    enabled: ids.length > 0,
  });

export const useEpisodesData = (ids: number[]) => {
  return useQuery(episodesQueryOptions(ids));
};
