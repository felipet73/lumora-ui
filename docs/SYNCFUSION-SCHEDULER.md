# Syncfusion Scheduler (LumoraScheduler)

`LumoraScheduler` es el wrapper oficial de `ScheduleComponent` en `@lumora/ui-syncfusion`.

## Vistas soportadas

- `Day`
- `Week`
- `WorkWeek`
- `Month`
- `Agenda`

## API principal

- `events: LumoraEvent[]`
- `selectedDate?`
- `views?`
- `timezone?`
- `onEventCreate?`
- `onEventUpdate?`
- `onEventDelete?`
- `onEventClick?`
- `eventTemplate?`

## Integracion CRUD

El wrapper normaliza eventos Syncfusion via `actionBegin`:

- `eventCreate` -> `onEventCreate`
- `eventChange` -> `onEventUpdate`
- `eventRemove` -> `onEventDelete`

Para backend:

1. persistir en `onEventCreate/Update/Delete`
2. actualizar estado local (optimista o despues de respuesta)

## Timezone

Puedes pasar `timezone` si necesitas consistencia multi-sede. Si no se pasa, usa timezone local del navegador.

