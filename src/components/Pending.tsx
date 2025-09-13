import type { FC } from 'react';
import { Spinner } from '@/components/ui/spinner.tsx';

export const Pending: FC = () => {
  return (
    <Spinner variant="bars" size={32} />
  )
};