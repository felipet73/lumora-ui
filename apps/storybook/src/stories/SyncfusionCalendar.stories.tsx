import { useState } from 'react';
import { LumoraCalendar } from '@lumora/ui-syncfusion';

export function SyncfusionCalendarStory() {
  const [value, setValue] = useState<Date | null>(new Date('2026-02-22'));

  return (
    <LumoraCalendar
      title="LumoraCalendar"
      subtitle={value ? `Selected: ${value.toDateString()}` : 'No date selected'}
      value={value ?? undefined}
      onChange={setValue}
    />
  );
}
