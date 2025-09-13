import { describe, it, expect } from 'vitest';
import { RickAndMortyAPI } from '../api';
import type { SearchParams } from '../schemas';

describe('RickAndMortyAPI', () => {
  describe('getCharacters', () => {
    it('fetches characters with default params', async () => {
      const params: SearchParams = {
        page: 1,
        pageSize: 20,
        name: '',
        status: undefined,
      };

      const result = await RickAndMortyAPI.getCharacters(params);

      expect(result).toBeDefined();
      expect(result.results).toHaveLength(4); // Based on our mock data
      expect(result.info.count).toBe(4);
      expect(result.results[0].name).toBe('Rick Sanchez');
      expect(result.results[0].status).toBe('alive');
    });

    it('filters characters by name', async () => {
      const params: SearchParams = {
        page: 1,
        pageSize: 20,
        name: 'rick',
        status: undefined,
      };

      const result = await RickAndMortyAPI.getCharacters(params);

      expect(result.results).toHaveLength(1);
      expect(result.results[0].name).toBe('Rick Sanchez');
    });

    it('filters characters by status', async () => {
      const params: SearchParams = {
        page: 1,
        pageSize: 20,
        name: '',
        status: 'dead',
      };

      const result = await RickAndMortyAPI.getCharacters(params);

      expect(result.results).toHaveLength(1);
      expect(result.results[0].status).toBe('dead');
      expect(result.results[0].name).toBe('Dead Character');
    });

    it('handles pagination correctly', async () => {
      const params: SearchParams = {
        page: 1,
        pageSize: 10,
        name: '',
        status: undefined,
      };

      const result = await RickAndMortyAPI.getCharacters(params);

      expect(result.results).toHaveLength(4);
      expect(result.info.pages).toBe(1);
      expect(result.info.next).toBeNull();
      expect(result.info.prev).toBeNull();
    });

    it('combines name and status filters', async () => {
      const params: SearchParams = {
        page: 1,
        pageSize: 20,
        name: 'smith',
        status: 'alive',
      };

      const result = await RickAndMortyAPI.getCharacters(params);

      expect(result.results).toHaveLength(2); // Morty Smith and Summer Smith
      expect(result.results.every((char) => char.name.toLowerCase().includes('smith'))).toBe(true);
      expect(result.results.every((char) => char.status === 'alive')).toBe(true);
    });
  });

  describe('getCharacter', () => {
    it('fetches a single character by id', async () => {
      const character = await RickAndMortyAPI.getCharacter(1);

      expect(character).toBeDefined();
      expect(character.id).toBe(1);
      expect(character.name).toBe('Rick Sanchez');
      expect(character.status).toBe('alive');
      expect(character.species).toBe('Human');
    });

    it('throws error for non-existent character', async () => {
      await expect(RickAndMortyAPI.getCharacter(999)).rejects.toThrow(
        'Failed to fetch character 999',
      );
    });
  });

  describe('getMultipleEpisodes', () => {
    it('fetches multiple episodes by ids', async () => {
      const episodes = await RickAndMortyAPI.getMultipleEpisodes([1, 2]);

      expect(episodes).toHaveLength(2);
      expect(episodes[0].id).toBe(1);
      expect(episodes[0].name).toBe('Pilot');
      expect(episodes[1].id).toBe(2);
      expect(episodes[1].name).toBe('Lawnmower Dog');
    });

    it('returns empty array for empty input', async () => {
      const episodes = await RickAndMortyAPI.getMultipleEpisodes([]);
      expect(episodes).toHaveLength(0);
    });

    it('handles single episode request', async () => {
      const episodes = await RickAndMortyAPI.getMultipleEpisodes([1]);

      expect(episodes).toHaveLength(1);
      expect(episodes[0].id).toBe(1);
      expect(episodes[0].name).toBe('Pilot');
    });
  });

  describe('extractIdFromUrl', () => {
    it('extracts id from episode URL', () => {
      const url = 'https://rickandmortyapi.com/api/episode/1';
      const id = RickAndMortyAPI.extractIdFromUrl(url);
      expect(id).toBe(1);
    });

    it('extracts id from character URL', () => {
      const url = 'https://rickandmortyapi.com/api/character/42';
      const id = RickAndMortyAPI.extractIdFromUrl(url);
      expect(id).toBe(42);
    });

    it('handles URLs with trailing slash', () => {
      const url = 'https://rickandmortyapi.com/api/episode/123/';
      const id = RickAndMortyAPI.extractIdFromUrl(url);
      expect(id).toBe(123);
    });
  });
});
