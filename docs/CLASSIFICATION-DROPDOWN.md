# CLASSIFICATION-DROPDOWN

## Proposito
`ClassificationTreeDropdown` permite seleccionar clasificaciones desde formatos standard y custom en una sola UX:
- selector de formato
- search rapida debounced
- resultados con breadcrumb
- arbol navegable con iconografia folder/item

## Standard vs Custom
- `standard`: formatos como `MasterFormat`, `UniFormat`, `OmniClass`.
- `custom`: overlays por pais/org (`EC`, `MX`, `ORG:*`) con `mapsTo` opcional hacia standard.

## Contrato base
- `formats: ClassificationFormat[]`
- `activeFormatId?`, `onFormatChange?`
- `value?`, `onChange?`
- `getNodePath?`
- `searchEnabled?`, `debounceMs?`

## Maximo 5 niveles
- El componente espera `level` entre `1..5`.
- Nodos con `level > 5` se omiten en render y generan `console.warn` en desarrollo.

## Search behavior
- `searchText` inmediato en input.
- `appliedQuery` debounced (default `250ms`).
- index precomputado por formato: `code + name + breadcrumb + tags`.
- resultados limitados a top 20 para mantener respuesta fluida.

## Engine + composicion
- `@lumora/ui-syncfusion` provee `ClassificationDropDownTree` como engine de arbol/dropdown con soporte de `itemTemplate` e `iconCss`.
- `@lumora/ui-react` compone UX premium encima (selector de formato, search debounced, resultados con breadcrumb, seleccion controlada).

## Iconografia
- Nodo con hijos: icono tipo carpeta.
- Nodo hoja: icono tipo item/documento.
- Soporta `iconCss` (`lu-ico lu-ico-folder` / `lu-ico lu-ico-leaf`) para interoperar con wrappers.
- Colores por tokens:
  - default: `--text2`
  - selected: `--accent`/`--text` segun estado
- Sin hardcodes de color.
