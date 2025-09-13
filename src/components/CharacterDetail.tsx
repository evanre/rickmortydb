import { useParams, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { toast } from 'sonner'

import { useCharacter, useEpisodes } from '../lib/queries'
import { Button } from './ui/button'
import { Skeleton } from './ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'

export function CharacterDetail() {
  const { id } = useParams({ from: '/character/$id' })
  const navigate = useNavigate()

  const {
    data: character,
    error: characterError,
    isLoading: isCharacterLoading,
  } = useCharacter(id)

  const {
    data: episodes,
    error: episodesError,
    isLoading: isEpisodesLoading,
  } = useEpisodes(character?.episode ?? [])

  const handleBack = () => {
    navigate({ 
      to: '/', 
      search: {
        page: undefined,
        pageSize: undefined,
        name: undefined,
        status: undefined,
      }
    })
  }

  if (characterError) {
    toast.error('Failed to load character details')
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Character Not Found</h2>
          <p className="text-gray-600 mb-4">
            {characterError instanceof Error ? characterError.message : 'Something went wrong'}
          </p>
          <Button onClick={handleBack}>Back to Characters</Button>
        </div>
      </div>
    )
  }

  if (isCharacterLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <Skeleton className="h-8 w-32 mb-4" />
          <Skeleton className="h-10 w-48" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <Skeleton className="aspect-square w-full rounded-lg" />
          </div>

          <div className="md:col-span-2 space-y-6">
            <div>
              <Skeleton className="h-8 w-64 mb-4" />
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Skeleton className="h-6 w-32 mb-4" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!character) {
    return null
  }

  const statusColors = {
    alive: 'text-green-600 bg-green-100',
    dead: 'text-red-600 bg-red-100',
    unknown: 'text-gray-600 bg-gray-100',
  }

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={handleBack}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Characters
        </Button>
        <h1 className="text-3xl font-bold">{character.name}</h1>
      </div>

      {/* Character Details */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Character Image */}
        <div className="md:col-span-1">
          <img
            src={character.image}
            alt={character.name}
            className="w-full aspect-square object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Character Information */}
        <div className="md:col-span-2 space-y-6">
          {/* Basic Info */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Character Information</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="font-medium text-gray-600">Status:</span>
                <span
                  className={`px-2 py-1 rounded-full text-sm font-medium ${statusColors[character.status]}`}
                >
                  {character.status}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="font-medium text-gray-600">Species:</span>
                <span>{character.species}</span>
              </div>
              {character.type && (
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium text-gray-600">Type:</span>
                  <span>{character.type}</span>
                </div>
              )}
              <div className="flex justify-between items-center py-2 border-b">
                <span className="font-medium text-gray-600">Gender:</span>
                <span>{character.gender}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="font-medium text-gray-600">Origin:</span>
                <span>{character.origin.name}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="font-medium text-gray-600">Last Location:</span>
                <span>{character.location.name}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="font-medium text-gray-600">Episodes Count:</span>
                <span>{character.episode.length}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-medium text-gray-600">Created:</span>
                <span>{new Date(character.created).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Episodes List */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Episodes</h2>
            
            {episodesError && (
              <div className="text-red-600 mb-4">
                Failed to load episodes. Please try again later.
              </div>
            )}

            {isEpisodesLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : episodes && episodes.length > 0 ? (
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Episode</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Air Date</TableHead>
                      <TableHead className="w-[100px]">Link</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {episodes.map((episode) => (
                      <TableRow key={episode.id}>
                        <TableCell className="font-medium">
                          {episode.episode}
                        </TableCell>
                        <TableCell>{episode.name}</TableCell>
                        <TableCell>{episode.air_date}</TableCell>
                        <TableCell>
                          <a
                            href={episode.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-blue-600 hover:text-blue-800"
                            title="View episode details"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No episodes found for this character.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}