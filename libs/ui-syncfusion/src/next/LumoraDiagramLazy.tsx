import type { LumoraDiagramProps } from '../LumoraDiagram';
import { createLumoraNextLazy } from './_lazyFactory';

export const LumoraDiagramLazy = createLumoraNextLazy<LumoraDiagramProps>(
  () => import('../LumoraDiagram').then((m) => ({ default: m.LumoraDiagram })),
  'LumoraDiagramLazy'
);
