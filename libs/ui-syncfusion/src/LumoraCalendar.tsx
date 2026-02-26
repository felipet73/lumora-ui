import { CalendarComponent } from '@syncfusion/ej2-react-calendars';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraCalendarProps = LumoraSyncfusionBaseProps & {
  value?: Date;
  min?: Date;
  max?: Date;
  onChange?: (date: Date | null) => void;
};

export function LumoraCalendar({
  className,
  title = 'LumoraCalendar',
  subtitle,
  style,
  id,
  variant = 'panel',
  value,
  min,
  max,
  onChange
}: LumoraCalendarProps) {
  initSyncfusion();

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <CalendarComponent
          className="e-control e-calendar lu-syncfusion-calendar"
          value={value}
          min={min}
          max={max}
          change={(args: unknown) => {
            const raw = args as { value?: Date | null };
            onChange?.(raw.value ?? null);
          }}
        />
      </div>
    </div>
  );
}
