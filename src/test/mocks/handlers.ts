import { http, HttpResponse } from 'msw';
import type { Character, Episode, Info } from 'rickmortyapi';

const mockCharacters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
    location: { name: 'Citadel of Ricks', url: 'https://rickandmortyapi.com/api/location/3' },
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    episode: [
      'https://rickandmortyapi.com/api/episode/1',
      'https://rickandmortyapi.com/api/episode/2',
    ],
    url: 'https://rickandmortyapi.com/api/character/1',
    created: '2017-11-04T18:48:46.250Z',
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'unknown', url: '' },
    location: { name: 'Citadel of Ricks', url: 'https://rickandmortyapi.com/api/location/3' },
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    episode: [
      'https://rickandmortyapi.com/api/episode/1',
      'https://rickandmortyapi.com/api/episode/2',
    ],
    url: 'https://rickandmortyapi.com/api/character/2',
    created: '2017-11-04T18:50:21.651Z',
  },
  {
    id: 3,
    name: 'Summer Smith',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Female',
    origin: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    location: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    episode: ['https://rickandmortyapi.com/api/episode/6'],
    url: 'https://rickandmortyapi.com/api/character/3',
    created: '2017-11-04T19:09:56.428Z',
  },
  {
    id: 4,
    name: 'Dead Character',
    status: 'Dead',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'unknown', url: '' },
    location: { name: 'unknown', url: '' },
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
    episode: ['https://rickandmortyapi.com/api/episode/1'],
    url: 'https://rickandmortyapi.com/api/character/4',
    created: '2017-11-04T19:09:56.428Z',
  },
];

const mockEpisodes: Episode[] = [
  {
    id: 1,
    name: 'Pilot',
    air_date: 'December 2, 2013',
    episode: 'S01E01',
    characters: [
      'https://rickandmortyapi.com/api/character/1',
      'https://rickandmortyapi.com/api/character/2',
    ],
    url: 'https://rickandmortyapi.com/api/episode/1',
    created: '2017-11-10T12:56:33.798Z',
  },
  {
    id: 2,
    name: 'Lawnmower Dog',
    air_date: 'December 9, 2013',
    episode: 'S01E02',
    characters: [
      'https://rickandmortyapi.com/api/character/1',
      'https://rickandmortyapi.com/api/character/2',
    ],
    url: 'https://rickandmortyapi.com/api/episode/2',
    created: '2017-11-10T12:56:33.916Z',
  },
];

export const handlers = [
  // Characters list
  http.get('https://rickandmortyapi.com/api/character*', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') ?? '1', 10);
    const name = url.searchParams.get('name') ?? '';
    const status = url.searchParams.get('status') ?? '';

    let filteredCharacters = mockCharacters;

    // Filter by name
    if (name) {
      filteredCharacters = filteredCharacters.filter((char) =>
        char.name.toLowerCase().includes(name.toLowerCase()),
      );
    }

    // Filter by status
    if (status) {
      filteredCharacters = filteredCharacters.filter((char) => char.status === status);
    }

    // Simulate pagination
    const itemsPerPage = 20;
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedResults = filteredCharacters.slice(startIndex, endIndex);

    const totalPages = Math.ceil(filteredCharacters.length / itemsPerPage);

    const getPageStr = (pageNumber: number) =>
      `https://rickandmortyapi.com/api/character?page=${String(pageNumber)}`;

    const response: Info<Character[]> = {
      info: {
        count: filteredCharacters.length,
        pages: totalPages,
        next: page < totalPages ? getPageStr(page + 1) : null,
        prev: page > 1 ? getPageStr(page - 1) : null,
      },
      results: paginatedResults,
    };

    return HttpResponse.json(response);
  }),

  // Single character
  http.get('https://rickandmortyapi.com/api/character/:id', ({ params }) => {
    const idParam = params.id;
    if (typeof idParam !== 'string') return new HttpResponse(null, { status: 400 });
    const id = parseInt(idParam, 10);
    const character = mockCharacters.find((char) => char.id === id);

    if (!character) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(character);
  }),

  // Multiple episodes
  http.get('https://rickandmortyapi.com/api/episode/:ids', ({ params }) => {
    const idsParam = params.ids;
    if (typeof idsParam !== 'string') return new HttpResponse(null, { status: 400 });
    const ids = idsParam.split(',').map((id) => parseInt(id, 10));
    const episodes = mockEpisodes.filter((episode) => ids.includes(episode.id));

    if (episodes.length === 0) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(episodes.length === 1 ? episodes[0] : episodes);
  }),

  // Single episode
  http.get('https://rickandmortyapi.com/api/episode/:id', ({ params }) => {
    const idParam = params.id;
    if (typeof idParam !== 'string') return new HttpResponse(null, { status: 400 });
    const id = parseInt(idParam, 10);
    const episode = mockEpisodes.find((ep) => ep.id === id);

    if (!episode) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(episode);
  }),
];
