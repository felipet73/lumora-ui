# COMPONENT STANDARDS (v1)

## Layout y densidad
- Alturas: sm 36px / md 40px / lg 44px.
- Radius: 12px default, 10px compact.
- Border: `1px solid var(--border)`.
- Focus: `outline 2px solid var(--focus)` con offset 2px.

## Tokens obligatorios
- No usar colores hardcodeados en componentes.
- Componentes React deben depender de `@lumora/tokens` + `@lumora/styles`.
- Cualquier estado visual (hover/active/disabled/focus) usa `var(--token)`.

## Comportamiento base por componente
- `Button/IconButton`: variantes neutral/accent + tamanos sm/md/lg.
- `Input/SearchInput`: estados hover/focus tokenizados.
- `Tabs`: trigger accesible con `aria-selected` y panel asociado.
- `Panel/SidebarShell`: layout reusable para dock/explorer.
- `ListRow`: base interactiva para explorers.
- `TreeExplorer`: lista aplanada virtualizada, sin arbol DOM profundo.
- `Tooltip`: primitivo accesible mediante Radix.
- `ThemeProvider`: solo aplica `data-theme` en `documentElement`.

## Estados TreeExplorer
- Altura de row fija: 34px (rango aceptado 32-36px) para virtualizacion eficiente.
- Icono de expand/collapse: `+` y `-`.
- Tipografia compacta para labels densas (aprox 0.82rem).
- Hover row: incremento sutil de glow y borde hacia accent.
- Selected row: fondo blend con `var(--accent)` + `var(--glow-strong)`.
- Focus row/container: `focus-visible` obligatorio.
- Expand/collapse: indicador visual por fila y accion por doble click/flechas.
- Drag/drop: estado visual de `dragging` y `drop-target` tokenizado.

## Accesibilidad
- `focus-visible` obligatorio.
- Roles ARIA en Tabs.
- `IconButton` requiere label accesible.
- Navegacion por teclado en listas interactivas (`ArrowUp/Down/Left/Right`).
