import { getCharacters, getCharacter, getEpisode, type Character } from 'rickmortyapi';

import { type CharacterSearchParams, PageSize } from '@/lib/schemas';
import { getPageStr } from '@/lib/utils';

const failureResponse = {
  data: {},
  status: 404,
  statusMessage: '',
};

export const getCharactersPerPage = async (
  params: CharacterSearchParams,
): ReturnType<typeof getCharacters> => {
  const itemsPerApiPage = PageSize.MEDIUM;
  const { page, pageSize, name, status } = params;

  if (pageSize === itemsPerApiPage) {
    return getCharacters(params);
  }

  const startItemIndex = (page - 1) * pageSize;
  const endItemIndex = startItemIndex + pageSize - 1;
  const startApiPage = Math.floor(startItemIndex / itemsPerApiPage) + 1;
  const endApiPage = Math.floor(endItemIndex / itemsPerApiPage) + 1;

  const apiCalls = [];
  for (let apiPage = startApiPage; apiPage <= endApiPage; apiPage++) {
    apiCalls.push(
      getCharacters({
        page: apiPage,
        name,
        status,
      }),
    );
  }

  const responses = await Promise.allSettled(apiCalls);

  if (responses.every((res) => res.status === 'rejected' || res.value.status !== 200)) {
    return failureResponse;
  }

  const allCharacters: Character[] = [];
  let totalCount = 0;
  let totalPages = 0;
  let url: URL | null = null;

  for (const response of responses) {
    if (response.status === 'rejected') {
      continue;
    }
    const { status, data } = response.value;
    if (status === 200 && data.results && data.info) {
      allCharacters.push(...data.results);
      totalCount = data.info.count;
      totalPages = Math.ceil(totalCount / pageSize);
      if (!url) {
        if (data.info.next) {
          url = new URL(data.info.next);
        } else if (data.info.prev) {
          url = new URL(data.info.prev);
        }
      }
    }
  }

  const firstFetchedItemIndex = (startApiPage - 1) * itemsPerApiPage;
  const startIndexInFetchedData = startItemIndex - firstFetchedItemIndex;
  const endIndexInFetchedData = Math.min(startIndexInFetchedData + pageSize, allCharacters.length);
  const pageResults = allCharacters.slice(startIndexInFetchedData, endIndexInFetchedData);

  if (pageResults.length === 0) {
    return failureResponse;
  }

  return {
    status: 200,
    data: {
      info: {
        count: totalCount,
        pages: totalPages,
        next: page < totalPages ? getPageStr(url, page + 1) : null,
        prev: page > 1 ? getPageStr(url, page - 1) : null,
      },
      results: pageResults,
    },
    statusMessage: '',
  };
};

export { getCharactersPerPage as getCharacters, getCharacter, getEpisode };
