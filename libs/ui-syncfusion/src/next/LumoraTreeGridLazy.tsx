import type { LumoraTreeGridProps } from '../LumoraTreeGrid';
import { createLumoraNextLazy } from './_lazyFactory';

export const LumoraTreeGridLazy = createLumoraNextLazy<LumoraTreeGridProps>(
  () => import('../LumoraTreeGrid').then((m) => ({ default: m.LumoraTreeGrid })),
  'LumoraTreeGridLazy'
);
