import { ArrowLeft, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

import { Button, Skeleton } from '@/components/ui';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui';
import { useCharacter } from '@/lib/queries';
import { charactersIdRoute } from '@/router';

export function CharacterDetail() {
  const { id } = charactersIdRoute.useParams();
  const navigate = charactersIdRoute.useNavigate();

  const {
    data: character,
    error: characterError,
    isLoading: isCharacterLoading,
  } = useCharacter(id);

  const handleBack = () => {
    void navigate({
      to: '/',
    });
  };

  if (characterError) {
    toast.error('Failed to load character details');
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-red-600">Character Not Found</h2>
          <p className="mb-4 text-gray-600">
            {characterError instanceof Error ? characterError.message : 'Something went wrong'}
          </p>
          <Button onClick={handleBack}>Back to Characters</Button>
        </div>
      </div>
    );
  }

  if (isCharacterLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <Skeleton className="mb-4 h-8 w-32" />
          <Skeleton className="h-10 w-48" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1">
            <Skeleton className="aspect-square w-full rounded-lg" />
          </div>

          <div className="space-y-6 md:col-span-2">
            <div>
              <Skeleton className="mb-4 h-8 w-64" />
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
              <Skeleton className="mb-4 h-6 w-32" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!character) {
    return null;
  }

  const statusColors = {
    alive: 'text-green-600 bg-green-100',
    dead: 'text-red-600 bg-red-100',
    unknown: 'text-gray-600 bg-gray-100',
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={handleBack} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Characters
        </Button>
        <h1 className="text-3xl font-bold">{character.name}</h1>
      </div>

      {/* Character Details */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Character Image */}
        <div className="md:col-span-1">
          <img
            src={character.image}
            alt={character.name}
            className="aspect-square w-full rounded-lg object-cover shadow-lg"
          />
        </div>

        {/* Character Information */}
        <div className="space-y-6 md:col-span-2">
          {/* Basic Info */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Character Information</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b py-2">
                <span className="font-medium text-gray-600">Status:</span>
                <span
                  className={`rounded-full px-2 py-1 text-sm font-medium ${statusColors[character.status]}`}
                >
                  {character.status}
                </span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="font-medium text-gray-600">Species:</span>
                <span>{character.species}</span>
              </div>
              {character.type && (
                <div className="flex items-center justify-between border-b py-2">
                  <span className="font-medium text-gray-600">Type:</span>
                  <span>{character.type}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-b py-2">
                <span className="font-medium text-gray-600">Gender:</span>
                <span>{character.gender}</span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="font-medium text-gray-600">Origin:</span>
                <span>{character.origin.name}</span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="font-medium text-gray-600">Last Location:</span>
                <span>{character.location.name}</span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="font-medium text-gray-600">Episodes Count:</span>
                <span>{character.episode.length}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="font-medium text-gray-600">Created:</span>
                <span>{new Date(character.created).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Episodes List */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Episodes</h2>

            {episodesError && (
              <div className="mb-4 text-red-600">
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
              <div className="overflow-hidden rounded-lg border">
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
                        <TableCell className="font-medium">{episode.episode}</TableCell>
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
              <p className="py-8 text-center text-gray-500">
                No episodes found for this character.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
