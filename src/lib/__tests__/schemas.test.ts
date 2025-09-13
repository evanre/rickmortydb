import { describe, it, expect } from 'vitest'
import {
  searchParamsSchema,
  characterSchema,
  filterFormSchema,
  charactersResponseSchema,
} from '../schemas'

describe('Schema validation', () => {
  describe('searchParamsSchema', () => {
    it('validates and transforms valid search params', () => {
      const input = {
        page: '2',
        pageSize: '50',
        name: '  rick  ',
        status: 'alive' as const,
      }
      
      const result = searchParamsSchema.parse(input)
      
      expect(result).toEqual({
        page: 2,
        pageSize: 50,
        name: 'rick',
        status: 'alive',
      })
    })

    it('applies default values for missing params', () => {
      const input = {}
      
      const result = searchParamsSchema.parse(input)
      
      expect(result).toEqual({
        page: 1,
        pageSize: 20,
        name: '',
        status: undefined,
      })
    })

    it('coerces invalid page to default', () => {
      const input = { page: '0' }
      
      const result = searchParamsSchema.parse(input)
      
      expect(result.page).toBe(1) // Should be coerced to default due to min(1) constraint
    })

    it('handles invalid pageSize gracefully', () => {
      const input = { pageSize: '25' } // Not in allowed values
      
      // This should either use default or throw validation error
      expect(() => searchParamsSchema.parse(input)).toThrow()
    })

    it('trims whitespace from name', () => {
      const input = { name: '   morty   ' }
      
      const result = searchParamsSchema.parse(input)
      
      expect(result.name).toBe('morty')
    })

    it('validates status enum', () => {
      const validInput = { status: 'dead' as const }
      const result = searchParamsSchema.parse(validInput)
      expect(result.status).toBe('dead')
      
      const invalidInput = { status: 'invalid' }
      expect(() => searchParamsSchema.parse(invalidInput)).toThrow()
    })
  })

  describe('filterFormSchema', () => {
    it('validates form data with defaults', () => {
      const input = {
        name: 'test',
        status: 'alive' as const,
        pageSize: 10 as const,
      }
      
      const result = filterFormSchema.parse(input)
      
      expect(result).toEqual({
        name: 'test',
        status: 'alive',
        pageSize: 10,
      })
    })

    it('applies default values', () => {
      const input = {}
      
      const result = filterFormSchema.parse(input)
      
      expect(result).toEqual({
        name: '',
        status: undefined,
        pageSize: 20,
      })
    })

    it('validates pageSize enum', () => {
      const validSizes = [10, 20, 50] as const
      
      validSizes.forEach(size => {
        const result = filterFormSchema.parse({ pageSize: size })
        expect(result.pageSize).toBe(size)
      })
      
      expect(() => filterFormSchema.parse({ pageSize: 25 })).toThrow()
    })
  })

  describe('characterSchema', () => {
    it('validates complete character object', () => {
      const input = {
        id: 1,
        name: 'Rick Sanchez',
        status: 'alive' as const,
        species: 'Human',
        type: '',
        gender: 'Male' as const,
        origin: {
          name: 'Earth (C-137)',
          url: 'https://rickandmortyapi.com/api/location/1',
        },
        location: {
          name: 'Citadel of Ricks',
          url: 'https://rickandmortyapi.com/api/location/3',
        },
        image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
        episode: [
          'https://rickandmortyapi.com/api/episode/1',
          'https://rickandmortyapi.com/api/episode/2',
        ],
        url: 'https://rickandmortyapi.com/api/character/1',
        created: '2017-11-04T18:48:46.250Z',
      }
      
      const result = characterSchema.parse(input)
      
      expect(result).toEqual(input)
    })

    it('validates gender enum', () => {
      const validGenders = ['Female', 'Male', 'Genderless', 'unknown'] as const
      
      validGenders.forEach(gender => {
        const character = {
          id: 1,
          name: 'Test',
          status: 'alive' as const,
          species: 'Human',
          type: '',
          gender,
          origin: { name: 'Test', url: 'test' },
          location: { name: 'Test', url: 'test' },
          image: 'test.jpg',
          episode: [],
          url: 'test',
          created: '2023-01-01',
        }
        
        expect(() => characterSchema.parse(character)).not.toThrow()
      })
    })

    it('rejects invalid status', () => {
      const character = {
        id: 1,
        name: 'Test',
        status: 'invalid',
        species: 'Human',
        type: '',
        gender: 'Male' as const,
        origin: { name: 'Test', url: 'test' },
        location: { name: 'Test', url: 'test' },
        image: 'test.jpg',
        episode: [],
        url: 'test',
        created: '2023-01-01',
      }
      
      expect(() => characterSchema.parse(character)).toThrow()
    })
  })

  describe('charactersResponseSchema', () => {
    it('validates complete API response', () => {
      const input = {
        info: {
          count: 826,
          pages: 42,
          next: 'https://rickandmortyapi.com/api/character?page=2',
          prev: null,
        },
        results: [
          {
            id: 1,
            name: 'Rick Sanchez',
            status: 'alive' as const,
            species: 'Human',
            type: '',
            gender: 'Male' as const,
            origin: { name: 'Earth (C-137)', url: 'test' },
            location: { name: 'Citadel of Ricks', url: 'test' },
            image: 'test.jpg',
            episode: ['test'],
            url: 'test',
            created: '2017-11-04T18:48:46.250Z',
          },
        ],
      }
      
      const result = charactersResponseSchema.parse(input)
      
      expect(result.info.count).toBe(826)
      expect(result.results).toHaveLength(1)
      expect(result.results[0].name).toBe('Rick Sanchez')
    })

    it('handles null next/prev values', () => {
      const input = {
        info: {
          count: 1,
          pages: 1,
          next: null,
          prev: null,
        },
        results: [],
      }
      
      const result = charactersResponseSchema.parse(input)
      
      expect(result.info.next).toBeNull()
      expect(result.info.prev).toBeNull()
    })
  })
})