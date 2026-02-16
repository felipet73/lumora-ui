# @lumora/ui-react

## Proposito
Componentes React base de Lumora alineados a tokens y estilos compartidos.

## Instalacion
```bash
pnpm add @lumora/ui-react @lumora/tokens @lumora/styles
```

## Estilos requeridos
```tsx
import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';
import '@lumora/ui-react/styles.css';
```

## API v1
- `ThemeProvider`
- `Button`, `IconButton`
- `Input`, `SearchInput`
- `Tabs`
- `Panel`, `SidebarShell`
- `ListRow`
- `Tooltip`

## Dependencias permitidas (Nx boundaries)
- Puede depender de: `@lumora/tokens`, `@lumora/styles`.
- No puede depender de apps.

## Ejemplo
```tsx
import { ThemeProvider, Button, SearchInput } from '@lumora/ui-react';

export function Demo() {
  return (
    <ThemeProvider theme="dark">
      <Button variant="accent">Guardar</Button>
      <SearchInput placeholder="Buscar" />
    </ThemeProvider>
  );
}
```
