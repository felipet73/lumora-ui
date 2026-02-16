# THEMES

## Temas v1
- `white`
- `dark` (neutro con glow blanco)
- `dark-blue`
- `dark-green`

## Implementacion
Los temas viven en `libs/tokens/src/themes.css`.

```css
:root { color-scheme: dark; }
:root[data-theme="dark"] { ... }
:root[data-theme="white"] { ... }
:root[data-theme="dark-blue"] { ... }
:root[data-theme="dark-green"] { ... }
```

## Runtime switching
```ts
import { setTheme } from '@lumora/tokens';

setTheme('dark-blue');
```

En Storybook (`apps/storybook/src/main.tsx`), el selector de Theme preview aplica
`data-theme` directamente sobre `document.documentElement` (`html`).

## Regla de consumo
- Componentes y estilos base consumen solo `var(--token)`.
- Cambios visuales entre temas se logran cambiando `data-theme` en `:root`.
- `dark` es el fallback runtime por defecto.
