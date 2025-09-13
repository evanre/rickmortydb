import type { FC } from 'react';
import { Link } from '@tanstack/react-router';

export const NotFound: FC = () => {
  return (
    <div>
      <p>Not Found.</p>
      <Link to="/">Start Over</Link>
    </div>
  )
};