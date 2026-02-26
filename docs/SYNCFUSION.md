# SYNCFUSION RUNTIME

## Objetivo
Configurar Syncfusion en runtime sin exponer licencia en el repositorio y con inicializacion unica por app shell.

## Variables de entorno
- Next.js: `NEXT_PUBLIC_SYNCFUSION_LICENSE`
- Vite: `VITE_SYNCFUSION_LICENSE`

Ejemplo local (`.env.local`, no commitear):
```bash
NEXT_PUBLIC_SYNCFUSION_LICENSE=YOUR_SYNCFUSION_LICENSE_KEY
```

## Inicializacion recomendada
Llamar una vez en el root de la app/microfrontend:

```ts
import { initSyncfusion } from '@lumora/ui-syncfusion';

initSyncfusion();
```

Ubicacion sugerida:
- Next.js App Router: `app/layout.tsx`
- Next.js Pages Router: `pages/_app.tsx`
- Vite/SPA: `main.tsx`

## Que hace `initSyncfusion()`
1. Registra licencia (`ensureSyncfusionLicenseRegistered`) si existe key.
2. Carga theme base Syncfusion (`bootstrap5`) y luego overrides Lumora.
3. Evita registro/boot repetido (idempotente).

## Orden de estilos
`syncfusion-theme.ts` carga:
1. CSS base Syncfusion por modulo
2. `syncfusion-overrides.css` (tokens Lumora)

No importar CSS Syncfusion por componente wrapper.
