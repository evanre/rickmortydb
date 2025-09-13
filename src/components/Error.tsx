import { ErrorComponent } from '@tanstack/react-router';
import { type FC } from 'react';

export const Error: FC<{ error: Error }> = ({ error }) => {
  return <ErrorComponent error={error} />;
};
