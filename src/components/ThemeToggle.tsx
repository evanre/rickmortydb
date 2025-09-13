import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { type FC } from 'react';

import { Button } from '@/components/ui';

export const ThemeToggle: FC = () => {
  const { theme, setTheme, systemTheme } = useTheme();

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const next = currentTheme === 'dark' ? 'light' : 'dark';

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => {
        setTheme(next);
      }}
      aria-label="Toggle Theme"
    >
      {currentTheme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
};
