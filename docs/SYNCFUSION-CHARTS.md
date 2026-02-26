# Syncfusion Charts (LumoraChart)

`LumoraChart` es el wrapper oficial de charts Syncfusion en `@lumora/ui-syncfusion`.

## Tipos soportados

- `line`
- `area`
- `column`
- `bar`
- `stackedColumn`
- `pie`
- `donut`

## API (resumen)

- `series: LumoraChartSeries[]`
- `type?: LumoraChartType` (opcional, si cada serie ya define su tipo)
- `primaryXAxis?`, `primaryYAxis?`
- `legend?`
- `tooltip?`
- `onPointClick?`
- `height?`, `width?`

## Presets

Helpers exportados desde `chartPresets.ts`:

- `createLineSeries(...)`
- `createColumnSeries(...)`
- `createStackedColumnSeries(...)`
- `createDonutSeries(...)`

## Notas de uso

- No importar `@syncfusion/*` fuera de `@lumora/ui-syncfusion`.
- Para dashboards, memoiza `series` y `data` (`useMemo`) para evitar rerenders innecesarios.
- Los colores se delegan al theme base Syncfusion; Lumora aplica look & feel via CSS overrides (tooltip, labels, legend, gridlines).

