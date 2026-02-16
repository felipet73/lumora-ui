# @lumora/ui-syncfusion

## Proposito
Wrappers Lumora para componentes Syncfusion. Las apps nunca usan Syncfusion crudo: consumen solo `Lumora*`.

## Instalacion
```bash
pnpm add @lumora/ui-syncfusion @lumora/tokens @lumora/styles @lumora/ui-react
```

## Uso
```tsx
import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';
import '@lumora/ui-syncfusion/syncfusion-overrides.css';
import { LumoraGrid } from '@lumora/ui-syncfusion';

const rows = [
  { name: 'Scene A', status: 'Ready' },
  { name: 'Scene B', status: 'Draft' }
];

export function Example() {
  return <LumoraGrid columns={['name', 'status']} rows={rows} className="custom-grid" />;
}
```

## Theming
- Los wrappers siguen el tema activo por `data-theme` en `html`/`:root`.
- Overlays y controles usan solo tokens (`var(--*)`) mediante `syncfusion-overrides.css`.

## Dependencias permitidas (Nx boundaries)
- Puede depender de: `@lumora/ui-react`, `@lumora/tokens`, `@lumora/styles`.
- No puede depender de apps.