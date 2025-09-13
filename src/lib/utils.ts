import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const typedKeys = <T extends object>(obj: T) => {
  return Object.keys(obj) as (keyof T)[];
};
