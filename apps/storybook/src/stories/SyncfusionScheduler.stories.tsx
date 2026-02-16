import { LumoraScheduler } from '@lumora/ui-syncfusion';

const events = [
  { id: '1', title: 'Sprint Planning', start: '09:00', end: '09:45' },
  { id: '2', title: 'Design Review', start: '11:00', end: '11:30' },
  { id: '3', title: 'Client Demo', start: '16:00', end: '16:30' }
];

export function SyncfusionSchedulerStory() {
  return <LumoraScheduler title="LumoraScheduler" subtitle="Mock scheduler wrapper" events={events} />;
}