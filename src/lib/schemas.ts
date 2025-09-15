import { z } from 'zod';

export enum PageSize {
  SMALL = 10,
  MEDIUM = 20,
  LARGE = 50,
}

export enum CharacterStatus {
  Alive = 'Alive',
  Dead = 'Dead',
  Unknown = 'unknown',
}
export enum CharacterGender {
  Female = 'Female',
  Male = 'Male',
  Genderless = 'Genderless',
  Unknown = 'unknown',
}

export const DEFAULT_PAGE_SIZE = PageSize.MEDIUM;
export const DEFAULT_PAGE_INDEX = 1;

export const characterSearchSchema = z.object({
  page: z.number().int().min(1).default(1).catch(1),
  pageSize: z
    .union([z.literal(PageSize.SMALL), z.literal(PageSize.MEDIUM), z.literal(PageSize.LARGE)])
    .default(PageSize.MEDIUM)
    .catch(PageSize.MEDIUM),
  name: z.string().trim().default('').catch(''),
  status: z
    .union([
      z.literal(CharacterStatus.Alive),
      z.literal(CharacterStatus.Dead),
      z.literal(CharacterStatus.Unknown),
      z.string().length(0),
    ])
    .default('')
    .catch(''),
  gender: z
    .union([
      z.literal(CharacterGender.Female),
      z.literal(CharacterGender.Male),
      z.literal(CharacterGender.Genderless),
      z.literal(CharacterGender.Unknown),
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
  gender: '',
};

export const characterParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CharacterParams = z.infer<typeof characterParamsSchema>;
