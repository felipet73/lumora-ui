import {
  Agenda,
  Day,
  DragAndDrop,
  Inject,
  Month,
  Resize,
  ScheduleComponent,
  ViewDirective,
  ViewsDirective,
  Week,
  WorkWeek
} from '@syncfusion/ej2-react-schedule';
import type { ReactNode } from 'react';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraSchedulerView = 'Day' | 'Week' | 'WorkWeek' | 'Month' | 'Agenda';

export type LumoraEvent = {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  allDay?: boolean;
  location?: string;
  description?: string;
  category?: string;
  resourceId?: string;
  meta?: unknown;
};

export type LumoraSchedulerProps = LumoraSyncfusionBaseProps & {
  events: LumoraEvent[];
  height?: number | string;
  selectedDate?: Date;
  views?: LumoraSchedulerView[];
  timezone?: string;
  onEventCreate?: (e: LumoraEvent) => void | Promise<void>;
  onEventUpdate?: (e: LumoraEvent) => void | Promise<void>;
  onEventDelete?: (e: LumoraEvent) => void | Promise<void>;
  onEventClick?: (e: LumoraEvent) => void;
  eventTemplate?: (e: LumoraEvent) => ReactNode;
};

type SchedulerRecord = {
  Id: string;
  Subject: string;
  StartTime: Date;
  EndTime: Date;
  IsAllDay?: boolean;
  Location?: string;
  Description?: string;
  CategoryColor?: string;
  ResourceId?: string;
  LumoraEvent?: LumoraEvent;
};

const DEFAULT_VIEWS: LumoraSchedulerView[] = ['Week', 'Month', 'Agenda'];

function toSchedulerRecord(event: LumoraEvent): SchedulerRecord {
  return {
    Id: event.id,
    Subject: event.title,
    StartTime: event.startTime,
    EndTime: event.endTime,
    IsAllDay: event.allDay,
    Location: event.location,
    Description: event.description,
    ResourceId: event.resourceId,
    LumoraEvent: event
  };
}

function toLumoraEvent(record: unknown): LumoraEvent | null {
  const raw = record as Partial<SchedulerRecord> & {
    id?: string;
    title?: string;
    startTime?: Date;
    endTime?: Date;
    isAllDay?: boolean;
  };
  if (raw.LumoraEvent) {
    return raw.LumoraEvent;
  }
  const id = String(raw.Id ?? raw.id ?? '');
  const startTime = (raw.StartTime ?? raw.startTime) as Date | undefined;
  const endTime = (raw.EndTime ?? raw.endTime) as Date | undefined;
  if (!id || !startTime || !endTime) {
    return null;
  }
  return {
    id,
    title: String(raw.Subject ?? raw.title ?? ''),
    startTime,
    endTime,
    allDay: Boolean(raw.IsAllDay ?? raw.isAllDay),
    location: raw.Location,
    description: raw.Description,
    resourceId: raw.ResourceId
  };
}

function DefaultEventTemplate({ event }: { event: LumoraEvent }) {
  return (
    <div className="lu-scheduler-event">
      <div className="lu-scheduler-event__title" title={event.title}>
        {event.title}
      </div>
      <div className="lu-scheduler-event__time">
        {event.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -{' '}
        {event.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
}

export function LumoraScheduler({
  events,
  height = '100%',
  selectedDate = new Date(),
  views = DEFAULT_VIEWS,
  timezone,
  onEventCreate,
  onEventUpdate,
  onEventDelete,
  onEventClick,
  eventTemplate,
  className,
  title = 'LumoraScheduler',
  subtitle,
  style,
  id,
  variant = 'panel'
}: LumoraSchedulerProps) {
  initSyncfusion();

  const dataSource = events.map(toSchedulerRecord);

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <ScheduleComponent
          className="e-control e-schedule lu-syncfusion-scheduler"
          height={String(height)}
          selectedDate={selectedDate}
          currentView={views[0]}
          timezone={timezone}
          showQuickInfo={true}
          allowDragAndDrop={true}
          allowResizing={true}
          firstDayOfWeek={1}
          workDays={[1, 2, 3, 4, 5]}
          eventSettings={{
            dataSource,
            fields: {
              id: 'Id',
              subject: { name: 'Subject' },
              startTime: { name: 'StartTime' },
              endTime: { name: 'EndTime' },
              isAllDay: { name: 'IsAllDay' },
              location: { name: 'Location' },
              description: { name: 'Description' }
            },
            template: ((data: unknown) => {
              const lumora = toLumoraEvent(data);
              if (!lumora) return null;
              return eventTemplate ? eventTemplate(lumora) : <DefaultEventTemplate event={lumora} />;
            }) as unknown as string
          }}
          actionBegin={(args: unknown) => {
            const payload = args as { requestType?: string; data?: unknown | unknown[]; addedRecords?: unknown[]; changedRecords?: unknown[]; deletedRecords?: unknown[] };
            const extractFirst = (input: unknown | unknown[] | undefined) => (Array.isArray(input) ? input[0] : input);
            if (payload.requestType === 'eventCreate') {
              const ev = toLumoraEvent(extractFirst(payload.addedRecords ?? payload.data));
              if (ev) void onEventCreate?.(ev);
            } else if (payload.requestType === 'eventChange') {
              const ev = toLumoraEvent(extractFirst(payload.changedRecords ?? payload.data));
              if (ev) void onEventUpdate?.(ev);
            } else if (payload.requestType === 'eventRemove') {
              const ev = toLumoraEvent(extractFirst(payload.deletedRecords ?? payload.data));
              if (ev) void onEventDelete?.(ev);
            }
          }}
          eventClick={(args: unknown) => {
            const raw = args as { event?: unknown };
            const ev = toLumoraEvent(raw.event);
            if (ev) onEventClick?.(ev);
          }}
        >
          <ViewsDirective>
            {views.map((view) => (
              <ViewDirective key={view} option={view} />
            ))}
          </ViewsDirective>
          <Inject services={[Day, Week, WorkWeek, Month, Agenda, Resize, DragAndDrop]} />
        </ScheduleComponent>
      </div>
    </div>
  );
}

