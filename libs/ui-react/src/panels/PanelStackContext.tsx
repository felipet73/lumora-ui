import { createContext, useCallback, useMemo, useRef, useState, type PropsWithChildren } from 'react';
import type { PanelLayout, PanelRect, PanelSnapGuides, PanelSnapTarget, WorkspaceLayout } from './types';
import { getWorkspaceStorageKey, loadWorkspaces, saveWorkspaces } from './workspace-storage';

type SnapConfig = {
  snapEnabled: boolean;
  snapDistance: number;
  snapTargets: PanelSnapTarget[];
  snapLines: boolean;
};

type PanelRegistryEntry = {
  id: string;
  title: string;
  minimized: boolean;
  open: boolean;
  onMinimizedChange?: (minimized: boolean) => void;
  onOpenChange?: (open: boolean) => void;
  getLayout?: () => PanelLayout;
  applyLayout?: (layout: PanelLayout, options?: { merge?: boolean }) => void;
};

type PanelStackContextValue = {
  registerPanel: (id: string) => void;
  bringToFront: (id: string) => void;
  unregisterPanel: (id: string) => void;
  getZIndex: (id: string) => number;
  registerPanelMeta: (entry: PanelRegistryEntry) => void;
  minimize: (id: string) => void;
  restore: (id: string) => void;
  closePanel: (id: string) => void;
  minimizedPanels: Array<{ id: string; title: string }>;
  setPanelRect: (args: { id: string; rect: PanelRect; scope: string }) => void;
  clearPanelRect: (id: string) => void;
  findSnapPosition: (args: {
    id: string;
    proposedRect: PanelRect;
    scope: string;
    bounds: { width: number; height: number };
    snapDistance: number;
    snapTargets: PanelSnapTarget[];
  }) => { rect: PanelRect; guides: PanelSnapGuides | null };
  setSnapGuides: (
    guides: PanelSnapGuides | null,
    scope: string | null,
    bounds?: { left: number; top: number; width: number; height: number } | null
  ) => void;
  getSnapConfig: () => SnapConfig;
  exportLayout: (name?: string) => WorkspaceLayout;
  applyLayout: (layout: WorkspaceLayout, options?: { merge?: boolean }) => void;
  savePreset: (name: string) => void;
  loadPreset: (name: string, options?: { merge?: boolean }) => void;
  listPresets: () => string[];
  deletePreset: (name: string) => void;
  setMinimizationBarMetrics: (args: { scope: string; height: number; active: boolean }) => void;
  getReservedBottomInset: (scope: string) => number;
};

const STACK_BASE_ZINDEX = 1000;
const DEFAULT_SNAP_CONFIG: SnapConfig = {
  snapEnabled: true,
  snapDistance: 12,
  snapTargets: ['panels', 'viewport'],
  snapLines: true
};

type PanelRectEntry = {
  rect: PanelRect;
  scope: string;
};

type PanelStackProviderProps = PropsWithChildren<
  Partial<SnapConfig> & {
    workspaceStorageKey?: string;
  }
>;

function getRectEdges(rect: PanelRect) {
  return {
    left: rect.x,
    right: rect.x + rect.width,
    top: rect.y,
    bottom: rect.y + rect.height
  };
}

export const PanelStackContext = createContext<PanelStackContextValue | null>(null);

export function PanelStackProvider({
  children,
  snapEnabled = DEFAULT_SNAP_CONFIG.snapEnabled,
  snapDistance = DEFAULT_SNAP_CONFIG.snapDistance,
  snapTargets = DEFAULT_SNAP_CONFIG.snapTargets,
  snapLines = DEFAULT_SNAP_CONFIG.snapLines,
  workspaceStorageKey = getWorkspaceStorageKey()
}: PanelStackProviderProps) {
  const [zMap, setZMap] = useState<Map<string, number>>(new Map());
  const [panelRegistry, setPanelRegistry] = useState<Map<string, PanelRegistryEntry>>(new Map());
  const [workspaces, setWorkspaces] = useState<Record<string, WorkspaceLayout>>(() => loadWorkspaces(workspaceStorageKey));
  const [snapGuideState, setSnapGuideState] = useState<{
    guides: PanelSnapGuides | null;
    scope: string | null;
    bounds: { left: number; top: number; width: number; height: number } | null;
  }>({
    guides: null,
    scope: null,
    bounds: null
  });
  const [minimizationInsets, setMinimizationInsets] = useState<Record<string, number>>({});
  const counterRef = useRef(STACK_BASE_ZINDEX);
  const rectByIdRef = useRef<Map<string, PanelRectEntry>>(new Map());
  const snapConfigRef = useRef<SnapConfig>({
    snapEnabled,
    snapDistance,
    snapTargets,
    snapLines
  });
  const workspacesRef = useRef<Record<string, WorkspaceLayout>>(workspaces);

  snapConfigRef.current = { snapEnabled, snapDistance, snapTargets, snapLines };
  workspacesRef.current = workspaces;

  const registerPanel = useCallback((id: string) => {
    setZMap((prev) => {
      if (prev.has(id)) {
        return prev;
      }
      const next = new Map(prev);
      next.set(id, STACK_BASE_ZINDEX + next.size + 1);
      return next;
    });
  }, []);

  const bringToFront = useCallback((id: string) => {
    const nextCounter = counterRef.current + 1;
    counterRef.current = nextCounter;
    setZMap((prevMap) => {
      const current = prevMap.get(id);
      if (current === nextCounter) {
        return prevMap;
      }
      const next = new Map(prevMap);
      next.set(id, nextCounter);
      return next;
    });
  }, []);

  const unregisterPanel = useCallback((id: string) => {
    setZMap((prev) => {
      if (!prev.has(id)) {
        return prev;
      }
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
    setPanelRegistry((prev) => {
      if (!prev.has(id)) {
        return prev;
      }
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
    rectByIdRef.current.delete(id);
  }, []);

  const registerPanelMeta = useCallback((entry: PanelRegistryEntry) => {
    setPanelRegistry((prev) => {
      const current = prev.get(entry.id);
      if (
        current &&
        current.title === entry.title &&
        current.minimized === entry.minimized &&
        current.open === entry.open &&
        current.onMinimizedChange === entry.onMinimizedChange &&
        current.onOpenChange === entry.onOpenChange
      ) {
        current.getLayout = entry.getLayout;
        current.applyLayout = entry.applyLayout;
        return prev;
      }
      const next = new Map(prev);
      next.set(entry.id, entry);
      return next;
    });
  }, []);

  const minimize = useCallback(
    (id: string) => {
      const panel = panelRegistry.get(id);
      panel?.onMinimizedChange?.(true);
    },
    [panelRegistry]
  );

  const restore = useCallback(
    (id: string) => {
      const panel = panelRegistry.get(id);
      panel?.onOpenChange?.(true);
      panel?.onMinimizedChange?.(false);
      if (panel) {
        bringToFront(id);
      }
    },
    [bringToFront, panelRegistry]
  );

  const closePanel = useCallback(
    (id: string) => {
      const panel = panelRegistry.get(id);
      panel?.onOpenChange?.(false);
    },
    [panelRegistry]
  );

  const getZIndex = useCallback(
    (id: string) => {
      return zMap.get(id) ?? STACK_BASE_ZINDEX;
    },
    [zMap]
  );

  const exportLayout = useCallback(
    (name = 'workspace'): WorkspaceLayout => {
      const panels: PanelLayout[] = [];
      panelRegistry.forEach((entry, id) => {
        const layout = entry.getLayout?.();
        if (!layout) {
          return;
        }
        panels.push({
          ...layout,
          zIndex: zMap.get(id) ?? layout.zIndex
        });
      });
      return {
        name,
        updatedAt: new Date().toISOString(),
        panels
      };
    },
    [panelRegistry, zMap]
  );

  const applyLayout = useCallback(
    (layout: WorkspaceLayout, options?: { merge?: boolean }) => {
      const merge = options?.merge ?? false;
      const layoutById = new Map(layout.panels.map((panel) => [panel.id, panel]));

      panelRegistry.forEach((entry, panelId) => {
        const panelLayout = layoutById.get(panelId);
        if (!panelLayout) {
          if (!merge) {
            entry.onOpenChange?.(false);
          }
          return;
        }
        entry.applyLayout?.(panelLayout, { merge });
      });

      const orderedPanels = [...layout.panels].sort((a, b) => a.zIndex - b.zIndex);
      for (const panel of orderedPanels) {
        if (panelRegistry.has(panel.id)) {
          bringToFront(panel.id);
        }
      }
    },
    [bringToFront, panelRegistry]
  );

  const savePreset = useCallback(
    (name: string) => {
      if (!name.trim()) {
        return;
      }
      const layout = exportLayout(name.trim());
      setWorkspaces((prev) => {
        const next = {
          ...prev,
          [name.trim()]: layout
        };
        saveWorkspaces(next, workspaceStorageKey);
        return next;
      });
    },
    [exportLayout, workspaceStorageKey]
  );

  const loadPreset = useCallback(
    (name: string, options?: { merge?: boolean }) => {
      const fromState = workspacesRef.current[name];
      const fromStorage = fromState ? null : loadWorkspaces(workspaceStorageKey)[name];
      const target = fromState ?? fromStorage;
      if (!target) {
        return;
      }
      applyLayout(target, options);
    },
    [applyLayout, workspaceStorageKey]
  );

  const listPresets = useCallback(() => {
    return Object.keys(workspacesRef.current).sort((a, b) => {
      const aDate = workspacesRef.current[a]?.updatedAt ?? '';
      const bDate = workspacesRef.current[b]?.updatedAt ?? '';
      return bDate.localeCompare(aDate);
    });
  }, []);

  const deletePreset = useCallback(
    (name: string) => {
      setWorkspaces((prev) => {
        if (!prev[name]) {
          return prev;
        }
        const next = { ...prev };
        delete next[name];
        saveWorkspaces(next, workspaceStorageKey);
        return next;
      });
    },
    [workspaceStorageKey]
  );

  const setMinimizationBarMetrics = useCallback((args: { scope: string; height: number; active: boolean }) => {
    setMinimizationInsets((prev) => {
      const nextValue = args.active ? Math.max(0, Math.round(args.height)) : 0;
      const currentValue = prev[args.scope] ?? 0;
      if (currentValue === nextValue) {
        return prev;
      }
      if (nextValue === 0) {
        if (!(args.scope in prev)) {
          return prev;
        }
        const next = { ...prev };
        delete next[args.scope];
        return next;
      }
      return {
        ...prev,
        [args.scope]: nextValue
      };
    });
  }, []);

  const getReservedBottomInset = useCallback(
    (scope: string) => {
      const inset = minimizationInsets[scope] ?? 0;
      return Number.isFinite(inset) ? Math.max(0, inset) : 0;
    },
    [minimizationInsets]
  );

  const minimizedPanels = useMemo(
    () =>
      Array.from(panelRegistry.values())
        .filter((panel) => panel.open && panel.minimized)
        .map((panel) => ({ id: panel.id, title: panel.title })),
    [panelRegistry]
  );

  const setPanelRect = useCallback((args: { id: string; rect: PanelRect; scope: string }) => {
    const current = rectByIdRef.current.get(args.id);
    if (
      current &&
      current.scope === args.scope &&
      current.rect.x === args.rect.x &&
      current.rect.y === args.rect.y &&
      current.rect.width === args.rect.width &&
      current.rect.height === args.rect.height
    ) {
      return;
    }
    rectByIdRef.current.set(args.id, { rect: args.rect, scope: args.scope });
  }, []);

  const clearPanelRect = useCallback((id: string) => {
    rectByIdRef.current.delete(id);
  }, []);

  const findSnapPosition = useCallback(
    (args: {
      id: string;
      proposedRect: PanelRect;
      scope: string;
      bounds: { width: number; height: number };
      snapDistance: number;
      snapTargets: PanelSnapTarget[];
    }) => {
      const { id, proposedRect, scope, bounds, snapDistance, snapTargets } = args;
      const proposedEdges = getRectEdges(proposedRect);
      const best: {
        x: { delta: number; value: number; guide: number } | null;
        y: { delta: number; value: number; guide: number } | null;
      } = { x: null, y: null };

      const maybePickX = (edge: number, target: number, nextX: number) => {
        const delta = target - edge;
        const absDelta = Math.abs(delta);
        if (absDelta > snapDistance) {
          return;
        }
        if (!best.x || absDelta < Math.abs(best.x.delta)) {
          best.x = { delta, value: nextX, guide: target };
        }
      };

      const maybePickY = (edge: number, target: number, nextY: number) => {
        const delta = target - edge;
        const absDelta = Math.abs(delta);
        if (absDelta > snapDistance) {
          return;
        }
        if (!best.y || absDelta < Math.abs(best.y.delta)) {
          best.y = { delta, value: nextY, guide: target };
        }
      };

      if (snapTargets.includes('viewport')) {
        maybePickX(proposedEdges.left, 0, 0);
        maybePickX(proposedEdges.right, bounds.width, bounds.width - proposedRect.width);
        maybePickY(proposedEdges.top, 0, 0);
        maybePickY(proposedEdges.bottom, bounds.height, bounds.height - proposedRect.height);
      }

      if (snapTargets.includes('panels')) {
        for (const [otherId, entry] of rectByIdRef.current.entries()) {
          if (otherId === id || entry.scope !== scope) {
            continue;
          }
          const otherEdges = getRectEdges(entry.rect);
          maybePickX(proposedEdges.left, otherEdges.left, otherEdges.left);
          maybePickX(proposedEdges.left, otherEdges.right, otherEdges.right);
          maybePickX(proposedEdges.right, otherEdges.left, otherEdges.left - proposedRect.width);
          maybePickX(proposedEdges.right, otherEdges.right, otherEdges.right - proposedRect.width);

          maybePickY(proposedEdges.top, otherEdges.top, otherEdges.top);
          maybePickY(proposedEdges.top, otherEdges.bottom, otherEdges.bottom);
          maybePickY(proposedEdges.bottom, otherEdges.top, otherEdges.top - proposedRect.height);
          maybePickY(proposedEdges.bottom, otherEdges.bottom, otherEdges.bottom - proposedRect.height);
        }
      }

      return {
        rect: {
          ...proposedRect,
          x: best.x === null ? proposedRect.x : best.x.value,
          y: best.y === null ? proposedRect.y : best.y.value
        },
        guides:
          best.x || best.y
            ? {
                vertical: best.x?.guide,
                horizontal: best.y?.guide
              }
            : null
      };
    },
    []
  );

  const setSnapGuides = useCallback(
    (
      guides: PanelSnapGuides | null,
      scope: string | null,
      bounds?: { left: number; top: number; width: number; height: number } | null
    ) => {
      setSnapGuideState((prev) => {
        if (
          prev.scope === scope &&
          prev.bounds?.left === bounds?.left &&
          prev.bounds?.top === bounds?.top &&
          prev.bounds?.width === bounds?.width &&
          prev.bounds?.height === bounds?.height &&
          prev.guides?.vertical === guides?.vertical &&
          prev.guides?.horizontal === guides?.horizontal
        ) {
          return prev;
        }
        return { guides, scope, bounds: bounds ?? null };
      });
    },
    []
  );

  const getSnapConfig = useCallback(() => snapConfigRef.current, []);

  const value = useMemo(
    () => ({
      registerPanel,
      bringToFront,
      unregisterPanel,
      getZIndex,
      registerPanelMeta,
      minimize,
      restore,
      closePanel,
      minimizedPanels,
      setPanelRect,
      clearPanelRect,
      findSnapPosition,
      setSnapGuides,
      getSnapConfig,
      exportLayout,
      applyLayout,
      savePreset,
      loadPreset,
      listPresets,
      deletePreset,
      setMinimizationBarMetrics,
      getReservedBottomInset
    }),
    [
      applyLayout,
      bringToFront,
      clearPanelRect,
      closePanel,
      deletePreset,
      exportLayout,
      findSnapPosition,
      getSnapConfig,
      getZIndex,
      listPresets,
      loadPreset,
      minimize,
      minimizedPanels,
      registerPanel,
      registerPanelMeta,
      restore,
      savePreset,
      setMinimizationBarMetrics,
      setPanelRect,
      setSnapGuides,
      unregisterPanel,
      getReservedBottomInset
    ]
  );

  return (
    <PanelStackContext.Provider value={value}>
      {children}
      {snapGuideState.guides ? (
        <div
          className="lu-snap-guides"
          style={
            snapGuideState.bounds
              ? {
                  left: snapGuideState.bounds.left,
                  top: snapGuideState.bounds.top,
                  width: snapGuideState.bounds.width,
                  height: snapGuideState.bounds.height
                }
              : undefined
          }
          aria-hidden="true"
        >
          {snapGuideState.guides.vertical !== undefined ? (
            <span className="lu-snap-guide is-vertical" style={{ left: snapGuideState.guides.vertical }} />
          ) : null}
          {snapGuideState.guides.horizontal !== undefined ? (
            <span className="lu-snap-guide is-horizontal" style={{ top: snapGuideState.guides.horizontal }} />
          ) : null}
        </div>
      ) : null}
    </PanelStackContext.Provider>
  );
}
