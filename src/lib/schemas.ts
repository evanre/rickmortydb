import { z } from 'zod';

export enum PageSize {
  SMALL = 10,
  MEDIUM = 20,
  LARGE = 50,
}

export enum CharacterStatus {
  ALL = '',
  ALIVE = 'alive',
  DEAD = 'dead',
  UNKNOWN = 'unknown',
}

export const characterSearchDefaults = {
  page: 1,
  pageSize: PageSize.MEDIUM,
  name: '',
  status: CharacterStatus.ALL,
};

export const characterSearchSchema = z.object({
  page: z
    .number()
    .int()
    .min(1)
    .default(characterSearchDefaults.page)
    .catch(characterSearchDefaults.page),
  pageSize: z
    .union([z.literal(PageSize.SMALL), z.literal(PageSize.MEDIUM), z.literal(PageSize.LARGE)])
    .default(characterSearchDefaults.pageSize)
    .catch(characterSearchDefaults.pageSize),
  name: z.string().trim().default(characterSearchDefaults.name).catch(characterSearchDefaults.name),
  status: z
    .enum([
      CharacterStatus.ALL,
      CharacterStatus.ALIVE,
      CharacterStatus.DEAD,
      CharacterStatus.UNKNOWN,
    ])
    .default(characterSearchDefaults.status)
    .catch(characterSearchDefaults.status),
});

export type CharacterSearchParams = z.infer<typeof characterSearchSchema>;

export const characterParamsSchema = z.object({
  id: z.number().int().nonnegative(),
});

export type CharacterParams = z.infer<typeof characterParamsSchema>;
