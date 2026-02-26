import { useMemo, useState } from 'react';
import { LumoraScheduler, type LumoraEvent } from '@lumora/ui-syncfusion';

function createMockEvents(): LumoraEvent[] {
  const base = new Date();
  base.setHours(8, 0, 0, 0);
  return Array.from({ length: 30 }).map((_, idx) => {
    const start = new Date(base);
    start.setDate(base.getDate() + (idx % 10));
    start.setHours(8 + (idx % 5) * 2, 0, 0, 0);
    const end = new Date(start);
    end.setMinutes(end.getMinutes() + 60 + (idx % 3) * 30);
    return {
      id: `evt-${idx + 1}`,
      title: ['Inspeccion obra', 'Reunion proveedor', 'Planificacion', 'Turno cuadrilla', 'Revision QA'][idx % 5],
      startTime: start,
      endTime: end,
      location: ['Quito', 'Guayaquil', 'Cuenca'][idx % 3],
      description: `Evento #${idx + 1}`,
      category: ['planning', 'qa', 'ops'][idx % 3]
    };
  });
}

export function SyncfusionSchedulerStory() {
  const [events, setEvents] = useState<LumoraEvent[]>(() => createMockEvents());
  const [log, setLog] = useState<Record<string, unknown> | null>(null);

  return (
    <div className="story-stack">
      <LumoraScheduler
        title="LumoraScheduler"
        subtitle="Week + Month + Agenda"
        events={events}
        views={['Week', 'Month', 'Agenda']}
        height={420}
        onEventClick={(event) => setLog({ type: 'click', event })}
        onEventCreate={(event) => setLog({ type: 'create', event })}
        onEventUpdate={(event) => {
          setEvents((prev) => prev.map((e) => (e.id === event.id ? event : e)));
          setLog({ type: 'update', event });
        }}
        onEventDelete={(event) => {
          setEvents((prev) => prev.filter((e) => e.id !== event.id));
          setLog({ type: 'delete', event });
        }}
        variant="panel"
      />
      <pre className="story-debug">{JSON.stringify(log, null, 2)}</pre>
    </div>
  );
}

export function SyncfusionSchedulerAgendaStory() {
  const events = useMemo(() => createMockEvents(), []);
  return (
    <LumoraScheduler
      title="LumoraScheduler"
      subtitle="Agenda view focus"
      events={events}
      views={['Agenda']}
      height={360}
      variant="panel"
    />
  );
}

export function SyncfusionSchedulerCustomEventTemplateStory() {
  const events = useMemo(() => createMockEvents().slice(0, 12), []);
  return (
    <LumoraScheduler
      title="LumoraScheduler"
      subtitle="Custom eventTemplate"
      events={events}
      views={['Week', 'WorkWeek']}
      height={400}
      eventTemplate={(e) => (
        <div style={{ display: 'grid', gap: 2 }}>
          <strong style={{ fontSize: 12 }}>{e.title}</strong>
          <span style={{ fontSize: 11, opacity: 0.9 }}>{e.location}</span>
        </div>
      )}
      variant="panel"
    />
  );
}

