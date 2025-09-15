import { ExternalLink } from 'lucide-react';
import { type FC } from 'react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Skeleton,
} from '@/components/ui';
import { useEpisodesData } from '@/lib/queries';

export const CharacterEpisodes: FC<{ episodeIds?: number[] }> = ({ episodeIds = [] }) => {
  const { data = [], isLoading } = useEpisodesData(episodeIds);
  const dataArray = Array.isArray(data) ? data : [data];

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Episodes</h2>

      {isLoading ? (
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
              {Array.from({ length: Math.min(episodeIds.length || 5, 10) }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={4}>
                    <Skeleton className="h-5 w-full" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : dataArray.length > 0 ? (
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
              {dataArray.map((episode) => (
                <TableRow key={episode.id}>
                  <TableCell className="font-medium">{episode.episode}</TableCell>
                  <TableCell>{episode.name}</TableCell>
                  <TableCell>{episode.air_date}</TableCell>
                  <TableCell>
                    <a
                      href={episode.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 inline-flex items-center"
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
        <p className="text-muted-foreground py-8 text-center">
          No episodes found for this character.
        </p>
      )}
    </div>
  );
};
