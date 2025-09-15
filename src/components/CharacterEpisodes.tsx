import { ExternalLink } from 'lucide-react';
import { type FC } from 'react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui';
import { useEpisodesData } from '@/lib/queries';

export const CharacterEpisodes: FC<{ episodeIds?: number[] }> = ({ episodeIds = [] }) => {
  const { data = [] } = useEpisodesData(episodeIds);
  const dataArray = Array.isArray(data) ? data : [data];

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Episodes</h2>

      {dataArray.length > 0 ? (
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
        <p className="py-8 text-center text-gray-500">No episodes found for this character.</p>
      )}
    </div>
  );
};
