import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { type FC } from 'react';
import { useMemo } from 'react';
import { toast } from 'sonner';

import { CharacterEpisodes } from '@/components/CharacterEpisodes';
import { Button, Skeleton } from '@/components/ui';
import { useCharacterData } from '@/lib/queries';
import { statusClasses } from '@/lib/utils';
import { charactersIdRoute } from '@/router';

export const CharacterDetail: FC = () => {
  const { id } = charactersIdRoute.useParams();
  const navigate = charactersIdRoute.useNavigate();

  const { data, error, isLoading } = useCharacterData(id);
  const episodeIds = useMemo(() => {
    if (!data) return [];
    return data.episode.map((ep) => {
      const parts = ep.split('/');
      return Number(parts[parts.length - 1]);
    });
  }, [data]);

  const handleBack = () => {
    void navigate({
      to: '/',
    });
  };

  if (error) {
    toast.error('Failed to load character details');
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-red-600">Character Not Found</h2>
          <p className="text-muted-foreground mb-4">{error.message}</p>
          <Button onClick={handleBack}>Back to Characters</Button>
          <Link to="/character" search={(prev) => prev}>
            Back to Characters
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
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

  if (!data) {
    return null;
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={handleBack} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Characters
        </Button>
        <h1 className="text-3xl font-bold">{data.name}</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <img
            src={data.image}
            alt={data.name}
            className="aspect-square w-full rounded-lg object-cover shadow-lg"
          />
        </div>

        <div className="space-y-6 md:col-span-2">
          <div>
            <h2 className="mb-4 text-xl font-semibold">Character Information</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b py-2">
                <span className="text-muted-foreground font-medium">Status:</span>
                <span
                  className={`rounded-full px-2 py-1 text-sm font-medium ${statusClasses[data.status]}`}
                >
                  {data.status}
                </span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="text-muted-foreground font-medium">Species:</span>
                <span>{data.species}</span>
              </div>
              {data.type && (
                <div className="flex items-center justify-between border-b py-2">
                  <span className="text-muted-foreground font-medium">Type:</span>
                  <span>{data.type}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-b py-2">
                <span className="text-muted-foreground font-medium">Gender:</span>
                <span>{data.gender}</span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="text-muted-foreground font-medium">Origin:</span>
                <span>{data.origin.name}</span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="text-muted-foreground font-medium">Last Location:</span>
                <span>{data.location.name}</span>
              </div>
              <div className="flex items-center justify-between border-b py-2">
                <span className="text-muted-foreground font-medium">Episodes Count:</span>
                <span>{data.episode.length}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-muted-foreground font-medium">Created:</span>
                <span>{new Date(data.created).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <CharacterEpisodes episodeIds={episodeIds} />
        </div>
      </div>
    </div>
  );
};
