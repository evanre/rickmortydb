import { getCharacters, getCharacter, getEpisode } from 'rickmortyapi'
import type { SearchParams, Character, Episode, CharactersResponse } from './schemas'

export class RickAndMortyAPI {
  static async getCharacters(params: SearchParams): Promise<CharactersResponse> {
    const { page, pageSize, name, status } = params

    const itemsPerApiPage = 20
    const startItemIndex = (page - 1) * pageSize
    const endItemIndex = startItemIndex + pageSize - 1
    const startApiPage = Math.floor(startItemIndex / itemsPerApiPage) + 1
    const endApiPage = Math.floor(endItemIndex / itemsPerApiPage) + 1

    const apiCalls = []
    for (let apiPage = startApiPage; apiPage <= endApiPage; apiPage++) {
      apiCalls.push(
        getCharacters({
          page: apiPage,
          ...(name && { name }),
          ...(status && { status }),
        })
      )
    }

    const responses = await Promise.all(apiCalls)
    
    
    const allCharacters: Character[] = []
    let totalCount = 0
    let totalPages = 0
    
    for (const response of responses) {
      if (response.status === 200 && response.data && response.data.results && response.data.info) {
        const mappedResults = response.data.results.map((char: any) => ({
          ...char,
          status: char.status.toLowerCase() as 'alive' | 'dead' | 'unknown'
        }))
        allCharacters.push(...mappedResults)
        totalCount = response.data.info.count
        totalPages = Math.ceil(totalCount / pageSize)
      }
    }

    const firstFetchedItemIndex = (startApiPage - 1) * itemsPerApiPage
    const startIndexInFetchedData = startItemIndex - firstFetchedItemIndex
    const endIndexInFetchedData = Math.min(startIndexInFetchedData + pageSize, allCharacters.length)
    
    
    const pageResults = allCharacters.slice(startIndexInFetchedData, endIndexInFetchedData)
    

    return {
      info: {
        count: totalCount,
        pages: totalPages,
        next: page < totalPages ? `?page=${page + 1}` : null,
        prev: page > 1 ? `?page=${page - 1}` : null,
      },
      results: pageResults,
    }
  }

  static async getCharacter(id: number): Promise<Character> {
    const response = await getCharacter(id)
    
    if (response.status !== 200 || !response.data) {
      throw new Error(`Failed to fetch character ${id}`)
    }
    
    return {
      ...response.data,
      status: response.data.status.toLowerCase() as 'alive' | 'dead' | 'unknown'
    }
  }

  static async getEpisode(id: number): Promise<Episode> {
    const response = await getEpisode(id)
    
    if (response.status !== 200 || !response.data) {
      throw new Error(`Failed to fetch episode ${id}`)
    }
    
    return response.data
  }

  static async getMultipleEpisodes(ids: number[]): Promise<Episode[]> {
    if (ids.length === 0) return []
    
    const response = await getEpisode(ids)
    
    if (response.status !== 200 || !response.data) {
      throw new Error(`Failed to fetch episodes`)
    }
    
    return Array.isArray(response.data) ? response.data : [response.data]
  }

  static extractIdFromUrl(url: string): number {
    const parts = url.split('/')
    return parseInt(parts[parts.length - 1], 10)
  }
}