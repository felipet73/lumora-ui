import type { LumoraPdfViewerProps } from '../LumoraPdfViewer';
import { createLumoraNextLazy } from './_lazyFactory';

export const LumoraPdfViewerLazy = createLumoraNextLazy<LumoraPdfViewerProps>(
  () => import('../LumoraPdfViewer').then((m) => ({ default: m.LumoraPdfViewer })),
  'LumoraPdfViewerLazy'
);
