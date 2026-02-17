# DECISIONS (ADR)

Formato:
- Fecha
- Decision
- Motivo
- Consecuencias

## 2026-02-16
Decision: Tokens como CSS variables + temas via data-theme.
Motivo: Framework-agnostic para microfrontends (React/Angular) y facil override.
Consecuencias: Todo componente debe consumir var(--token); no hardcode.

## 2026-02-16
Decision: Monorepo con pnpm workspaces + Turborepo como task runner.
Motivo: Orquestacion simple de scripts cross-package y escalabilidad para apps/packages.
Consecuencias: Los scripts raiz delegan en `turbo run`; cada workspace define scripts estandar (`dev`, `build`, `lint`, `typecheck`, `test`).

## 2026-02-16
Decision: Versionado y publicacion con Changesets (`@changesets/cli`).
Motivo: Control explicito de versiones por paquete, changelogs y releases reproducibles en monorepo.
Consecuencias: Cada cambio publicable debe incluir archivo en `.changeset/`; la publicacion se ejecuta manualmente con `pnpm changeset publish`.

## 2026-02-16
Decision: Bundling por paquete con `tsup` y estrategia de exports dual (ESM+CJS+types).
Motivo: Entregables publicables desde el inicio con consumo amplio (toolchains ESM y CJS).
Consecuencias: Cada paquete publica `dist/index.js`, `dist/index.cjs` y `dist/index.d.ts` mediante `exports` en `package.json`.

## 2026-02-16
Decision: Tooltip en `@lumora/ui-react` implementado con primitives de Radix.
Motivo: Accesibilidad y comportamiento de overlay consistente sin reimplementar primitives complejas.
Consecuencias: `@lumora/ui-react` depende de `@radix-ui/react-tooltip`; estilos visuales permanecen tokenizados en CSS propio.

## 2026-02-16
Decision: Module boundaries con tagging Nx (`scope:*`, `type:*`) y regla `@nx/enforce-module-boundaries`.
Motivo: Evitar deuda arquitectonica y acoplamientos entre apps/libs durante crecimiento del monorepo.
Consecuencias:
- Apps (`scope:app`, `type:app`) solo pueden depender de libs (`type:lib`).
- `scope:ui-react` solo puede depender de `scope:tokens` y `scope:styles`.
- `scope:ui-syncfusion` solo puede depender de `scope:ui-react`, `scope:tokens`, `scope:styles`.

## 2026-02-16
Decision: Syncfusion adapters strategy (wrappers + scoped overrides).
Motivo: Garantizar integracion consistente por tema y evitar uso crudo de Syncfusion en apps.
Consecuencias:
- Las apps consumen solo wrappers `Lumora*` de `@lumora/ui-syncfusion`.
- Overrides visuales van en `syncfusion-overrides.css` bajo scope `.lu-syncfusion`.
- Overrides usan exclusivamente tokens (`var(--*)`) para preservar coherencia entre temas.
## 2026-02-16
Decision: TreeExplorer architecture con lista aplanada + virtualizacion.
Motivo: Sostener rendimiento estable para datasets grandes (hasta 50k nodos) sin freeze por profundidad/volumen.
Consecuencias:
- El render usa estructura flattened (`id`, `depth`) en lugar de DOM anidado.
- La seleccion por rango y la navegacion de teclado operan sobre indices visibles.
- La busqueda conserva contexto incluyendo ancestros y aplica reveal con scroll virtualizado.

## 2026-02-16
Decision: Storybook resuelve `@lumora/*` por alias a `libs/*/src` en desarrollo.
Motivo: Evitar errores por `dist` desactualizado (por ejemplo exports nuevos no presentes en hot reload).
Consecuencias:
- Storybook consume codigo fuente de libs para feedback inmediato en UI.
- Los subpaths CSS (`@lumora/ui-react/styles.css`, `@lumora/ui-syncfusion/syncfusion-overrides.css`) se mantienen via `exports`.

## 2026-02-16
Decision: TreeExplorer inicia colapsado (solo roots minimos expandidos en stories de stress).
Motivo: Evitar costo inicial de render y percepcion de freeze en datasets grandes.
Consecuencias:
- El usuario expande nodos bajo demanda.
- Las demos de 50k priorizan interaccion fluida desde el primer frame.

## 2026-02-16
Decision: TreeExplorer adopta interaccion editor-like (lineas de nivel, +/-, multi-icon, menu por item, drag&drop multi-seleccion).
Motivo: Acercar UX a exploradores de escena 3D sin romper contrato virtualizado.
Consecuencias:
- Se amplian props publicas con `onMoveNodes`, `getItemIcons`, `getItemOptions`, `onItemOptionSelect`.
- El estilo de fila prioriza densidad visual y jerarquia (tipografia compacta + niveles).
- El movimiento de nodos queda controlado externamente por el consumidor.
