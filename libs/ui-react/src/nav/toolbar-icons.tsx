import type { UiIconName } from '../icons';

const ICON_BY_KEY: Record<string, UiIconName> = {
  save: 'save',
  snap: 'snap',
  create: 'create',
  views: 'views',
  filters: 'filters',
  isolation: 'isolation',
  lock: 'lock',
  reset: 'reset',
  assist: 'assist',
  cleanup: 'cleanup',
  search: 'search'
};

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, '-');
}

export function getToolbarIconName(id: string, label?: string): UiIconName {
  const candidates = [id, label ?? ''].filter(Boolean).map(normalize);
  for (const key of candidates) {
    const icon = ICON_BY_KEY[key];
    if (icon) {
      return icon;
    }
  }
  return 'assist';
}
