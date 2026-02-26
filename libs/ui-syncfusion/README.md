# @lumora/ui-syncfusion

## Proposito
Wrappers Lumora para componentes Syncfusion. Las apps no deben usar Syncfusion crudo: consumen solo componentes `Lumora*`.

## Instalacion
```bash
pnpm add @lumora/ui-syncfusion @lumora/tokens @lumora/styles @lumora/ui-react
```

## Inicializacion (obligatoria)
```tsx
import { initSyncfusion } from '@lumora/ui-syncfusion';

initSyncfusion();
```

Llamar una sola vez en el root de la app shell / microfrontend.
La licencia se toma desde:
- `NEXT_PUBLIC_SYNCFUSION_LICENSE` (Next)
- `VITE_SYNCFUSION_LICENSE` (Vite)

## Uso (Grid MVP)
```tsx
import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';
import '@syncfusion/ej2-base/styles/material.css';
import '@lumora/ui-syncfusion/syncfusion-overrides.css';
import { LumoraGrid } from '@lumora/ui-syncfusion';

const rows = [
  { name: 'Scene A', status: 'Ready' },
  { name: 'Scene B', status: 'Draft' }
];

export function Example() {
  return <LumoraGrid columns={['name', 'status']} dataSource={rows} className="custom-grid" />;
}
```

## Orden de estilos (Regla de oro)
1. `initSyncfusion()` carga theme base Syncfusion (bootstrap5) por modulo.
2. `syncfusion-overrides.css` se aplica al final.
3. No sobrescribas fuera del scope `.lu-syncfusion`.

En Storybook, agrega estos imports en `apps/storybook/src/main.tsx` con el mismo orden.

## Theming
- Los wrappers siguen el tema activo por `data-theme` en `html`/`:root`.
- Overlays y controles usan solo tokens (`var(--*)`) mediante `syncfusion-overrides.css`.

## Wrappers disponibles (MVP)
- `LumoraGrid`
- `LumoraScheduler`
- `LumoraKanban`
- `LumoraChart`
- `LumoraSpreadsheet`
- `LumoraDocumentEditor`
- `LumoraPdfViewer`
- `LumoraRichTextEditor`
- `LumoraDiagram`
- `ClassificationDropDownTree`

## LumoraGrid (enterprise)
`LumoraGrid` ahora soporta:
- columnas con templates (`cellTemplate`, `headerTemplate`)
- editores por tipo (`text`, `number`, `currency`, `dropdown`, `autocomplete`, `custom`)
- context menu configurable por `ctx` (row/cell/header)
- aggregates (`sum`, `avg`, `count`)
- keyboard base (`Enter`, `Escape`, `Delete`)

Helpers exportados:
- `renderIconCell(icon, label?)`
- `renderBadgeCell(text, variant)`

## Snippets rapidos por wrapper
```tsx
import { LumoraSpreadsheet } from '@lumora/ui-syncfusion';
<LumoraSpreadsheet data={[['A', 'B'], ['1', '2']]} onSave={() => console.log('save')} />;
```

```tsx
import { LumoraDocumentEditor } from '@lumora/ui-syncfusion';
<LumoraDocumentEditor content="Scene documentation" readOnly={false} />;
```

```tsx
import { LumoraPdfViewer } from '@lumora/ui-syncfusion';
<LumoraPdfViewer url="about:blank" toolbar />;
```

```tsx
import { LumoraRichTextEditor } from '@lumora/ui-syncfusion';
<LumoraRichTextEditor value={value} onChange={setValue} placeholder="Write..." />;
```

```tsx
import { LumoraDiagram } from '@lumora/ui-syncfusion';
<LumoraDiagram nodes={[{ id: 'n1', label: 'Root' }]} edges={[]} onSelectionChange={console.log} />;
```

```tsx
import { ClassificationDropDownTree } from '@lumora/ui-syncfusion';

<ClassificationDropDownTree
  dataSource={[
    { id: 'mf-03', code: '03', name: 'Concrete', hasChildren: true },
    { id: 'mf-03-30-00', code: '03 30 00', name: 'Cast-in-Place Concrete', parentId: 'mf-03' }
  ]}
  value="mf-03-30-00"
  onChange={(id) => console.log(id)}
/>;
```

## Runtime y fallback
- En apps productivas, puedes conectar internamente cada wrapper a runtime Syncfusion real.
- En Storybook se usa fallback/mock render para evitar crash cuando faltan licencias, assets o servicios.
- Si un control requiere assets/workers/servicios, documenta su import/config en la app host y manten el wrapper Lumora como punto unico de consumo.

## API comun
- `className?: string`
- `style?: React.CSSProperties`
- `variant?: 'card' | 'panel'` (default por wrapper)

## Dependencias permitidas (Nx boundaries)
- Puede depender de: `@lumora/ui-react`, `@lumora/tokens`, `@lumora/styles`.
- No puede depender de apps.
