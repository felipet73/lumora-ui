# THEMES

## Temas v1
- `white`
- `dark`
- `dark-blue`
- `dark-green`

## Implementacion
Los temas viven en `packages/tokens/src/themes.css`.

```css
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

## Regla de consumo
- Componentes y estilos base consumen solo `var(--token)`.
- Cambios visuales entre temas se logran cambiando `data-theme` en `:root`.