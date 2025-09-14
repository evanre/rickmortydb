import { z } from 'zod';

export enum PageSize {
  SMALL = 10,
  MEDIUM = 20,
  LARGE = 50,
}

export enum CharacterStatus {
  ALIVE = 'alive',
  DEAD = 'dead',
  UNKNOWN = 'unknown',
}

export const characterSearchSchema = z.object({
  page: z.number().int().min(1).default(1).catch(1),
  pageSize: z
    .union([z.literal(PageSize.SMALL), z.literal(PageSize.MEDIUM), z.literal(PageSize.LARGE)])
    .default(PageSize.MEDIUM)
    .catch(PageSize.MEDIUM),
  name: z.string().min(3).trim().default('').catch(''),
  status: z
    .union([
      z.literal(CharacterStatus.ALIVE),
      z.literal(CharacterStatus.DEAD),
      z.literal(CharacterStatus.UNKNOWN),
      z.string().length(0),
    ])
    .default('')
    .catch(''),
});

export type CharacterSearchParams = z.infer<typeof characterSearchSchema>;

export const characterSearchDefaults: CharacterSearchParams = {
  page: 1,
  pageSize: PageSize.MEDIUM,
  name: '',
  status: '',
};

export const characterParamsSchema = z.object({
  id: z.number().int().nonnegative(),
});

export type CharacterParams = z.infer<typeof characterParamsSchema>;
