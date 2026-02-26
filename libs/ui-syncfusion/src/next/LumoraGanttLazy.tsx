import type { LumoraGanttProps } from '../LumoraGantt';
import { createLumoraNextLazy } from './_lazyFactory';

export const LumoraGanttLazy = createLumoraNextLazy<LumoraGanttProps>(
  () => import('../LumoraGantt').then((m) => ({ default: m.LumoraGantt })),
  'LumoraGanttLazy'
);
