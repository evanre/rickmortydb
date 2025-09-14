import { type AnyFieldMeta } from '@tanstack/form-core';
import { type FC } from 'react';
import { type ZodError } from 'zod';

interface FieldErrorsProps {
  meta: AnyFieldMeta;
}

export const FieldErrors: FC<FieldErrorsProps> = ({ meta }) => {
  if (!meta.isTouched) return null;

  return meta.errors.map(({ message }: ZodError, index) => (
    <p key={index} className="text-destructive text-sm font-medium">
      {message}
    </p>
  ));
};
