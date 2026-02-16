# @lumora/tokens

## Proposito
Define los tokens semanticos y temas v1 para LumoraNET UI.

## Que incluye
- `themes.css` con temas: `white`, `dark`, `dark-blue`, `dark-green`.
- Helpers runtime: `setTheme`, `getTheme`, `cycleTheme`, `THEMES`.

## Dependencias permitidas (Nx boundaries)
- No debe depender de otras libs internas.

## Uso en React
```tsx
import '@lumora/tokens/themes.css';
import { setTheme } from '@lumora/tokens';

setTheme('dark');
```

## Uso en Next.js
```tsx
import '@lumora/tokens/themes.css';
import { setTheme } from '@lumora/tokens';

export function ThemeBoot() {
  setTheme('white');
  return null;
}
```
