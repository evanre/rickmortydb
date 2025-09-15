import * as _ from 'lodash-es';
import { http, passthrough, HttpResponse, type PathParams } from 'msw';
import { type Character, type Info, type CharacterFilter } from 'rickmortyapi';

import { characterSearchDefaults } from '@/lib/schemas';
import { getPageStr } from '@/lib/utils';

import mockedData from './mockedData.json';

const mockCharacters = mockedData.characters as Character[];

const bseUrl = 'https://rickandmortyapi.com/api';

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

export const handlers = [
  http.get<PathParams, CharacterFilter>(
    bseUrl + '/character:rest*',
    async ({ params, request }) => {
      // Only handle the base /character endpoint, not /character/:id or /character/somethingelse
      if (params.rest !== '//') {
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay

      const url = new URL(request.url);
      const { page, name, status, gender } = parseSearchParams(url, characterSearchDefaults);

      let filteredCharacters = mockCharacters;

      // Filter by name
      if (name) {
        filteredCharacters = filteredCharacters.filter((char) =>
          char.name.toLowerCase().includes(name.toLowerCase()),
        );
      }

      // Filter by status
      if (status) {
        filteredCharacters = filteredCharacters.filter(
          (char) => char.status.toLowerCase() === status.toLowerCase(),
        );
      }
      // Filter by status
      if (gender) {
        filteredCharacters = filteredCharacters.filter(
          (char) => char.gender.toLowerCase() === gender.toLowerCase(),
        );
      }

      // Simulate pagination
      const itemsPerPage = 20;
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const paginatedResults = filteredCharacters.slice(startIndex, endIndex);

      const totalPages = Math.ceil(filteredCharacters.length / itemsPerPage);

      if (paginatedResults.length === 0) {
        return new HttpResponse({}, { status: 404 });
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

      console.log('evre msw', response);

      return HttpResponse.json(response);
    },
  ),

  // http.get(bseUrl + '/character/:id', ({ params }) => {
  //   const idParam = params.id;
  //   if (typeof idParam !== 'string') return new HttpResponse(null, { status: 400 });
  //   const id = parseInt(idParam, 10);
  //   const character = mockCharacters.find((char) => char.id === id);
  //
  //   if (!character) {
  //     return new HttpResponse(null, { status: 404 });
  //   }
  //
  //   return HttpResponse.json(character);
  // }),

  http.get('*', () => {
    return passthrough();
  }),
];
