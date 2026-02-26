# Syncfusion DropDownTree (LumoraDropDownTree)

`LumoraDropDownTree` es el wrapper oficial de Syncfusion `DropDownTreeComponent` en `@lumora/ui-syncfusion`.

## Proposito

- Arboles de clasificacion estandar/custom (pais/org)
- Selector jerarquico con popup
- Item template Lumora (folder vs leaf)
- Composicion de search/format selector desde capas superiores via slots (`headerTemplate`, `footerTemplate`)

## API principal

- `nodes: LumoraTreeNode[]`
- `value?: string`
- `onChange(value, node?)`
- `placeholder?`
- `popupHeight?` (default `360px`)
- `showClearButton?` (default `true`)
- `itemTemplate?`
- `headerTemplate?`
- `footerTemplate?`
- `onOpen?`, `onClose?`

## Notas de composicion

El wrapper no implementa search propio. Para UX avanzada:

- `ui-react` / `ui-apu` compone `headerTemplate` con:
  - selector de formato (MasterFormat / EC / etc.)
  - search input debounced
  - resultados custom

## Niveles maximos (1..5)

Si `node.level > 5`, el wrapper:

- emite `console.warn` (solo dev)
- hace clamp visual a nivel 5
- no rompe runtime

## Rendimiento

- Precomputa `hasChildren` cuando no viene en el nodo
- Resuelve `node` seleccionado por `Map(id -> node)`
- Search pesada debe hacerse fuera del wrapper (componente superior)

