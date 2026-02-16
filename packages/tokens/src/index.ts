export const THEMES = ['white', 'dark', 'dark-blue', 'dark-green'] as const;

export type ThemeName = (typeof THEMES)[number];

const THEME_ATTRIBUTE = 'data-theme';

export function isThemeName(value: string): value is ThemeName {
  return THEMES.includes(value as ThemeName);
}

export function getTheme(root: HTMLElement = document.documentElement): ThemeName {
  const value = root.getAttribute(THEME_ATTRIBUTE) ?? 'white';
  return isThemeName(value) ? value : 'white';
}

export function setTheme(theme: ThemeName, root: HTMLElement = document.documentElement): void {
  root.setAttribute(THEME_ATTRIBUTE, theme);
}

export function cycleTheme(root: HTMLElement = document.documentElement): ThemeName {
  const current = getTheme(root);
  const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
  setTheme(next, root);
  return next;
}