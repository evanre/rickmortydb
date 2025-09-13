import type { FC } from 'react';
import { ErrorComponent } from '@tanstack/react-router';

export const Error: FC<{ error: Error }> = ({ error }) => {
  return <ErrorComponent error={error} />;
};