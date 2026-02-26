import type { LumoraDocumentEditorProps } from '../LumoraDocumentEditor';
import { createLumoraNextLazy } from './_lazyFactory';

export const LumoraDocumentEditorLazy = createLumoraNextLazy<LumoraDocumentEditorProps>(
  () => import('../LumoraDocumentEditor').then((m) => ({ default: m.LumoraDocumentEditor })),
  'LumoraDocumentEditorLazy'
);
