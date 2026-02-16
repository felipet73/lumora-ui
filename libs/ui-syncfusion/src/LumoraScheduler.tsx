import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraSchedulerEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
};

export type LumoraSchedulerProps = LumoraSyncfusionBaseProps & {
  events: LumoraSchedulerEvent[];
};

export function LumoraScheduler({ events, className, title = 'LumoraScheduler', subtitle, style, id }: LumoraSchedulerProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-panel', 'lu-syncfusion-scheduler', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <ul className="e-control e-schedule">
          {events.map((event) => (
            <li key={event.id} className="e-appointment" tabIndex={0}>
              <strong>{event.title}</strong>
              <span>
                {event.start} - {event.end}
              </span>
            </li>
          ))}
        </ul>
      </MockBody>
    </div>
  );
}