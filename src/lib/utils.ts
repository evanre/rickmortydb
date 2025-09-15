import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { CharacterStatus } from '@/lib/schemas';

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const typedKeys = <T extends object>(obj: T) => {
  return Object.keys(obj) as (keyof T)[];
};

export const getItemsRange = (page?: number, pageSize?: number, total?: number) => {
  if (!page || !pageSize || !total) {
    return { start: 0, end: 0, total: 0 };
  }

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  return { start, end, total };
};

export const getPageStr = (url: null | URL, pageNumber: number): string | null => {
  if (!url) return url;
  url.searchParams.set('page', String(pageNumber));
  return url.toString();
};

export const statusClasses: Record<CharacterStatus, string> = {
  [CharacterStatus.Alive]:
    'bg-green-500/20 text-green-600 dark:bg-green-500/30 dark:text-green-400',
  [CharacterStatus.Dead]: 'bg-red-500/20 text-red-600 dark:bg-red-500/30 dark:text-red-400',
  [CharacterStatus.Unknown]: 'bg-muted text-muted-foreground',
};
