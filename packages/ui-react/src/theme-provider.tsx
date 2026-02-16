import { useEffect } from 'react';
import type { PropsWithChildren } from 'react';
import { setTheme, type ThemeName } from '@lumora/tokens';

export type ThemeProviderProps = PropsWithChildren<{
  theme: ThemeName;
}>;

export function ThemeProvider({ theme, children }: ThemeProviderProps) {
  useEffect(() => {
    setTheme(theme);
  }, [theme]);

  return <>{children}</>;
}