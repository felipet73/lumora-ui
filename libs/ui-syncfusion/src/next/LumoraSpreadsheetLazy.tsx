import type { LumoraSpreadsheetProps } from '../LumoraSpreadsheet';
import { createLumoraNextLazy } from './_lazyFactory';

export const LumoraSpreadsheetLazy = createLumoraNextLazy<LumoraSpreadsheetProps>(
  () => import('../LumoraSpreadsheet').then((m) => ({ default: m.LumoraSpreadsheet })),
  'LumoraSpreadsheetLazy'
);
