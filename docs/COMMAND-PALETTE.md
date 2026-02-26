# COMMAND-PALETTE

## Proposito
Ofrecer una paleta global de comandos estilo IDE (VSCode) para ejecutar acciones de navegacion y tooling sin acoplar logica de negocio.

## Componentes
- `CommandPalette`
- `useCommandPalette`
- `Command` registry (lista de comandos configurable por app)

## API
```ts
type Command = {
  id: string;
  title: string;
  subtitle?: string;
  keywords?: string[];
  icon?: ReactNode;
  run(): void;
  group?: string;
};

type CommandPaletteProps = {
  commands: Command[];
  open?: boolean;
  onOpenChange?(open: boolean): void;
  placeholder?: string;
};
```

## UX
- Hotkeys globales:
  - `Ctrl+K` / `Meta+K`: abrir/cerrar
  - `Escape`: cerrar
- Teclado:
  - `ArrowUp` / `ArrowDown`: navegar resultados
  - `Enter`: ejecutar comando seleccionado
- Busqueda:
  - Match por `title` + `keywords`
  - Ranking simple (exact/start/includes/secuencia)
- Render:
  - Modal centrado glass con overlay suave
  - Resultados agrupados por `group`

## Integracion recomendada
- Apps registran comandos via callbacks:
  - abrir paneles (`Properties`, `Layers`, `IFC Explorer`)
  - toggles dock
  - presets de workspace
- Evitar dependencias directas del CommandPalette con estado interno de features.

## Estilo
- Tokens-only (`--glass-bg`, `--border`, `--text`, `--accent`, `--glow`).
- Sin colores hardcode.
