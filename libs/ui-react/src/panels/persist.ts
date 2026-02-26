import type { PanelLayoutState } from './types';

const SAVE_DEBOUNCE_MS = 200;
const timers = new Map<string, ReturnType<typeof setTimeout>>();

function getStorage(storage: 'local' | 'session'): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return storage === 'session' ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}

export function loadLayout(key: string, storage: 'local' | 'session'): Partial<PanelLayoutState> | null {
  const target = getStorage(storage);
  if (!target) {
    return null;
  }

  const raw = target.getItem(key);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as Partial<PanelLayoutState>;
  } catch {
    return null;
  }
}

export function saveLayout(key: string, storage: 'local' | 'session', layout: Partial<PanelLayoutState>): void {
  const target = getStorage(storage);
  if (!target) {
    return;
  }

  const existing = timers.get(key);
  if (existing) {
    clearTimeout(existing);
  }

  const timer = setTimeout(() => {
    try {
      target.setItem(key, JSON.stringify(layout));
    } finally {
      timers.delete(key);
    }
  }, SAVE_DEBOUNCE_MS);

  timers.set(key, timer);
}
