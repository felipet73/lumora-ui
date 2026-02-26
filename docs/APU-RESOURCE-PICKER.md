# APU RESOURCE PICKER

## Proposito
Agregar seleccion de recursos real al editor de componentes APU (`@lumora/ui-apu`) usando:
- edicion inline en grid (autocomplete/combobox-like por columna `Nombre`)
- catalogo de recursos reusable con busqueda
- drag & drop desde catalogo hacia grid

## Arquitectura
- `@lumora/ui-apu` concentra la integracion (sin ciclos con `ui-react` / `ui-syncfusion`)
- `ResourceProvider` abstrae origen de datos (mock / futuro backend)
- `ApuComponentsGrid` usa `LumoraGrid` para edicion y context menu

## Provider API
`ResourceProvider`
- `search(group, query, limit, options?)`
- `getById(id)`

Implementaciones:
- `InMemoryResourceProvider` (MVP actual)
- `HttpResourceProvider` (placeholder)

## Inline autocomplete (MVP actual)
- Columna `Nombre` usa editor `autocomplete` de `LumoraGrid` con datasource local del grupo.
- Al editar una fila:
  - si el nombre coincide con un item del catalogo, se autocompleta:
    - `refId`
    - `unit`
    - `unitCost` (segun politica `autoFillUnitCost`)
    - `meta.resource`
- `allowCustomName` permite lineas manuales sin `refId`.

## Drag & Drop payload
Tipo de `dataTransfer`:
- `application/x-lumora-resource`

Payload JSON:
```json
{ "resourceId": "MAT-001", "group": "MAT" }
```

Comportamiento en `ApuComponentsGrid`:
- si el recurso es compatible con el grupo del grid, inserta linea nueva prellenada
- si no es compatible, muestra feedback visual `danger`

## Proximos pasos
- ComboBox Syncfusion real con datasource async por tecleo (provider.search)
- Seleccion de fila destino para drop (fill selected row vs append)
- ResourcePicker avanzado en panel flotante (browse + filtros por pais/proveedor)
- Reglas de Ecuador MO (tarifas oficiales, cuadrillas, autofill condicionado)
