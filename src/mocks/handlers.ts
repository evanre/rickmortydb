import * as _ from 'lodash-es';
import { http, passthrough, HttpResponse, type PathParams, type JsonBodyType } from 'msw';
import { type Character, type Episode, type Info, type CharacterFilter } from 'rickmortyapi';

import { characterSearchDefaults } from '@/lib/schemas';
import { getPageStr } from '@/lib/utils';

import mockedData from './mockedData.json';

const mockCharacters = mockedData.character as Character[];
const mockEpisodes = mockedData.episode as Episode[];

const bseUrl = 'https://rickandmortyapi.com/api';

// Simulate network delay but skip it during tests
const wait = (ms = 1000) =>
  new Promise((resolve) => {
    if (import.meta.env.TEST) {
      resolve(true);
    } else {
      setTimeout(resolve, ms);
    }
  });

export const parseSearchParams = <T extends Record<string, string | number>>(
  url: URL,
  defaults: T,
): T =>
  Object.keys(defaults).reduce(
    (acc, key) => {
      const def = defaults[key];
      const raw = url.searchParams.get(key);

      if (raw == null || raw.trim() === '') {
        return _.assign(acc, { [key]: def });
      }

      if (typeof def === 'number') {
        const n = Number(raw);
        return _.assign(acc, { [key]: Number.isNaN(n) ? def : n });
      }

      return _.assign(acc, { [key]: raw });
    },
    { ...defaults },
  );

const getEntitiesByIds = (
  entities: { id: number }[],
  _ids?: string | readonly string[],
): HttpResponse<JsonBodyType> => {
  if (!_ids) {
    return new HttpResponse(null, { status: 400 });
  }
  const ids = typeof _ids === 'string' ? _ids.split(',') : _.concat([], _ids);
  const found = entities.filter((char) => ids.includes(String(char.id)));

  if (found.length === 0) {
    return HttpResponse.json({ error: 'There is nothing here' }, { status: 404 });
  }

  if (found.length === 1) {
    return HttpResponse.json(found[0]);
  }

  return HttpResponse.json(found);
};

export const handlers = [
  http.get(bseUrl + '/character/avatar/:id', () => {
    return;
  }),

  http.get(bseUrl + '/character//:ids', async ({ params }) => {
    await wait();
    return getEntitiesByIds(mockCharacters, params.ids);
  }),

  http.get<PathParams, CharacterFilter>(bseUrl + '/character//*', async ({ request }) => {
    await wait();

    const url = new URL(request.url);
    const { page, name, status, gender } = parseSearchParams(url, characterSearchDefaults);

    let filteredCharacters = mockCharacters;

    if (name) {
      filteredCharacters = filteredCharacters.filter((char) =>
        char.name.toLowerCase().includes(name.toLowerCase()),
      );
    }

    if (status) {
      filteredCharacters = filteredCharacters.filter(
        (char) => char.status.toLowerCase() === status.toLowerCase(),
      );
    }

    if (gender) {
      filteredCharacters = filteredCharacters.filter(
        (char) => char.gender.toLowerCase() === gender.toLowerCase(),
      );
    }

    if (filteredCharacters.length === 0) {
      return HttpResponse.json({ error: 'There is nothing here' }, { status: 404 });
    }

    // Simulate pagination
    const itemsPerPage = 20;
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedResults = filteredCharacters.slice(startIndex, endIndex);

    const totalPages = Math.ceil(filteredCharacters.length / itemsPerPage);

    if (paginatedResults.length === 0) {
      return HttpResponse.json({ error: 'There is nothing here' }, { status: 404 });
    }

    const response: Info<Character[]> = {
      info: {
        count: filteredCharacters.length,
        pages: totalPages,
        next: page < totalPages ? getPageStr(url, page + 1) : null,
        prev: page > 1 ? getPageStr(url, page - 1) : null,
      },
      results: paginatedResults,
    };

    return HttpResponse.json(response);
  }),

  http.get(bseUrl + '/episode//:ids', async ({ params }) => {
    await wait();
    return getEntitiesByIds(mockEpisodes, params.ids);
  }),

  http.get('*', () => {
    return passthrough();
  }),
];
