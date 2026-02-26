import type { WorkspaceLayout } from './types';

const SAVE_DEBOUNCE_MS = 200;
const timers = new Map<string, ReturnType<typeof setTimeout>>();
const DEFAULT_WORKSPACES_KEY = 'lumora:workspaces';

function getStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function getWorkspaceStorageKey() {
  return DEFAULT_WORKSPACES_KEY;
}

export function loadWorkspaces(key = DEFAULT_WORKSPACES_KEY): Record<string, WorkspaceLayout> {
  const storage = getStorage();
  if (!storage) {
    return {};
  }
  const raw = storage.getItem(key);
  if (!raw) {
    return {};
  }
  try {
    const parsed = JSON.parse(raw) as Record<string, WorkspaceLayout>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveWorkspaces(workspaces: Record<string, WorkspaceLayout>, key = DEFAULT_WORKSPACES_KEY) {
  const storage = getStorage();
  if (!storage) {
    return;
  }
  const active = timers.get(key);
  if (active) {
    clearTimeout(active);
  }
  const timer = setTimeout(() => {
    try {
      storage.setItem(key, JSON.stringify(workspaces));
    } finally {
      timers.delete(key);
    }
  }, SAVE_DEBOUNCE_MS);
  timers.set(key, timer);
}
