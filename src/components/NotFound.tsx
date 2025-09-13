import { Link } from '@tanstack/react-router';
import { type FC } from 'react';

export const NotFound: FC = () => {
  return (
    <div>
      <p>Not Found.</p>
      <Link to="/">Start Over</Link>
    </div>
  );
};
