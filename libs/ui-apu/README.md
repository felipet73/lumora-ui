# @lumora/ui-apu

Integraciones UI del dominio APU/Presupuesto sobre componentes base Lumora (`@lumora/ui-react`) y adapters vendor (`@lumora/ui-syncfusion`).

## Proposito
- Evitar ciclos entre `ui-react` y `ui-syncfusion`.
- Implementar componentes de dominio como `ApuComponentsGrid` usando `LumoraGrid`.

## Uso
```tsx
import { ApuComponentsGrid } from '@lumora/ui-apu';
```

## Dependencias
- `@lumora/ui-react`
- `@lumora/ui-syncfusion`
- `@lumora/tokens`
- `@lumora/styles`

No importa `@syncfusion/*` directamente.
