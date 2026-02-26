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

## Tokens de estado (danger)
Cada tema define:
- `--danger`
- `--danger-strong`
- `--danger-glow`

Uso actual: indicador `forbidden` en DnD de `TreeExplorer`.

Valores actuales:
- `white`
  - `--danger: rgba(210, 55, 75, 0.86)`
  - `--danger-strong: rgba(180, 35, 55, 0.96)`
  - `--danger-glow: rgba(210, 55, 75, 0.28)`
- `dark`
  - `--danger: rgba(255, 120, 120, 0.82)`
  - `--danger-strong: rgba(255, 150, 150, 0.96)`
  - `--danger-glow: rgba(255, 120, 120, 0.55)`
- `dark-blue`
  - `--danger: rgba(255, 130, 150, 0.84)`
  - `--danger-strong: rgba(255, 160, 180, 0.96)`
  - `--danger-glow: rgba(255, 130, 150, 0.5)`
- `dark-green`
  - `--danger: rgba(255, 145, 145, 0.84)`
  - `--danger-strong: rgba(255, 172, 172, 0.96)`
  - `--danger-glow: rgba(255, 120, 120, 0.52)`

## Tokens de glass
Cada tema define:
- `--glass-bg`
- `--glass-border`

Valores actuales:
- `white`
  - `--glass-bg: color-mix(in oklab, var(--surface2) 84%, transparent)`
  - `--glass-border: color-mix(in oklab, var(--border) 86%, var(--accent) 14%)`
- `dark`
  - `--glass-bg: color-mix(in oklab, var(--surface2) 72%, transparent)`
  - `--glass-border: color-mix(in oklab, var(--border) 84%, var(--accent) 16%)`
- `dark-blue`
  - `--glass-bg: color-mix(in oklab, var(--surface2) 72%, transparent)`
  - `--glass-border: color-mix(in oklab, var(--border) 80%, var(--accent) 20%)`
- `dark-green`
  - `--glass-bg: color-mix(in oklab, var(--surface2) 70%, transparent)`
  - `--glass-border: color-mix(in oklab, var(--border) 82%, var(--accent) 18%)`
