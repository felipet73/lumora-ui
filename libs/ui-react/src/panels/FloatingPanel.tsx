import { type CSSProperties, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { UiIcon } from '../icons';
import { loadLayout, saveLayout } from './persist';
import { PanelStackContext } from './PanelStackContext';
import { usePanelZIndex } from './usePanelZIndex';
import { useDraggablePanel } from './useDraggablePanel';
import { useResizablePanel } from './useResizablePanel';
import type { FloatingPanelProps, PanelDock, PanelLayout, PanelPosition, PanelSize, ResizeHandle } from './types';

const DEFAULT_POSITION = { x: 24, y: 90 };
const DEFAULT_SIZE = { width: 420, height: 520 };
const DEFAULT_DOCK_SIZE = { width: 360, height: 280 };
const DEFAULT_RESIZE_HANDLES: ResizeHandle[] = ['e', 's', 'se'];
const DEFAULT_SNAP_DISTANCE = 12;

function useControllableValue<T>(controlled: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlled !== undefined;
  const value = isControlled ? (controlled as T) : internalValue;

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) {
        setInternalValue(next);
      }
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  return [value, setValue] as const;
}

function toNumberOrFallback(value: number | string | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function getBoundsRect(bounds: HTMLElement | null, reservedBottom = 0) {
  if (bounds) {
    const rect = bounds.getBoundingClientRect();
    const safeWidth = Number.isFinite(rect.width) ? rect.width : 0;
    const safeHeight = Number.isFinite(rect.height) ? rect.height : 0;
    const safeReservedBottom = Number.isFinite(reservedBottom) ? reservedBottom : 0;
    return {
      ...rect,
      width: safeWidth,
      height: Math.max(0, safeHeight - safeReservedBottom)
    };
  }
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 };
  }
  const safeReservedBottom = Number.isFinite(reservedBottom) ? reservedBottom : 0;
  return {
    width: Number.isFinite(window.innerWidth) ? window.innerWidth : 0,
    height: Math.max(0, (Number.isFinite(window.innerHeight) ? window.innerHeight : 0) - safeReservedBottom)
  };
}

function getDockPreviewStyle(dockCandidate: PanelDock, bounds: { width: number; height: number }): CSSProperties {
  const margin = 8;
  if (dockCandidate === 'left') {
    return {
      left: margin,
      top: margin,
      width: Math.max(220, bounds.width * 0.3),
      height: Math.max(180, bounds.height - margin * 2)
    };
  }
  if (dockCandidate === 'right') {
    const width = Math.max(220, bounds.width * 0.3);
    return {
      left: Math.max(margin, bounds.width - width - margin),
      top: margin,
      width,
      height: Math.max(180, bounds.height - margin * 2)
    };
  }

  const height = Math.max(160, bounds.height * 0.28);
  return {
    left: margin,
    top: Math.max(margin, bounds.height - height - margin),
    width: Math.max(220, bounds.width - margin * 2),
    height
  };
}

function createDockedStyle(
  dock: PanelDock,
  bounds: { width: number; height: number },
  dockSize: { width?: number; height?: number },
  isContained: boolean
): CSSProperties {
  const margin = 8;
  const width = dockSize.width ?? DEFAULT_DOCK_SIZE.width;
  const height = dockSize.height ?? DEFAULT_DOCK_SIZE.height;

  const base: CSSProperties = {
    left: 0,
    top: 0,
    transform: 'none',
    minWidth: 240,
    minHeight: 160,
    maxWidth: Math.max(240, bounds.width - margin * 2),
    maxHeight: Math.max(160, bounds.height - margin * 2)
  };

  if (dock === 'left') {
    return {
      ...base,
      width: Math.min(width, Math.max(240, bounds.width - margin * 2)),
      height: Math.max(160, bounds.height - margin * 2),
      ...(isContained ? { insetInlineStart: margin, insetBlockStart: margin } : { left: margin, top: margin })
    };
  }

  if (dock === 'right') {
    const resolvedWidth = Math.min(width, Math.max(240, bounds.width - margin * 2));
    return {
      ...base,
      width: resolvedWidth,
      height: Math.max(160, bounds.height - margin * 2),
      ...(isContained
        ? { insetInlineStart: Math.max(margin, bounds.width - resolvedWidth - margin), insetBlockStart: margin }
        : { left: Math.max(margin, bounds.width - resolvedWidth - margin), top: margin })
    };
  }

  return {
    ...base,
    width: Math.max(240, bounds.width - margin * 2),
    height: Math.min(height, Math.max(160, bounds.height - margin * 2)),
    ...(isContained
      ? { insetInlineStart: margin, insetBlockStart: Math.max(margin, bounds.height - height - margin) }
      : { left: margin, top: Math.max(margin, bounds.height - height - margin) })
  };
}

export function FloatingPanel({
  id,
  title,
  subtitle,
  containerId,
  open,
  onOpenChange,
  modal = false,
  closeOnBackdrop = true,
  defaultPosition = DEFAULT_POSITION,
  position,
  onPositionChange,
  collapsible = true,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  minimized,
  defaultMinimized = false,
  onMinimizedChange,
  resizable = true,
  resizeHandles = DEFAULT_RESIZE_HANDLES,
  defaultSize,
  size,
  onSizeChange,
  dock,
  defaultDock = 'free',
  onDockChange,
  dockSize = DEFAULT_DOCK_SIZE,
  snapThreshold = 18,
  snapEnabled,
  snapDistance,
  snapTargets,
  snapLines,
  persist = true,
  persistKey,
  storage = 'local',
  width,
  height,
  minWidth = 280,
  minHeight = 180,
  rightHeaderSlot,
  footer,
  className,
  style,
  children
}: FloatingPanelProps) {
  const stack = useContext(PanelStackContext);
  const { zIndex: stackZIndex, bringToFront } = usePanelZIndex(id);
  const resolvedPanelZIndex = modal ? stackZIndex + 100 : stackZIndex;
  const resolvedOverlayZIndex = Math.max(0, resolvedPanelZIndex - 1);
  const resolvedPersistKey = persistKey ?? `lumora:panel:${id}`;
  const persistedLayout = useMemo(
    () => (persist ? loadLayout(resolvedPersistKey, storage) : null),
    [persist, resolvedPersistKey, storage]
  );

  const initialPosition = persistedLayout?.position ?? defaultPosition;
  const numericWidth = toNumberOrFallback(width, DEFAULT_SIZE.width);
  const numericHeight = toNumberOrFallback(height, DEFAULT_SIZE.height);
  const initialSize =
    persistedLayout?.size ?? defaultSize ?? { width: numericWidth, height: numericHeight };
  const initialCollapsed = persistedLayout?.collapsed ?? defaultCollapsed;
  const initialDock = persistedLayout?.dock ?? defaultDock;
  const initialMinimized = defaultMinimized;

  const [isCollapsed, setIsCollapsed] = useControllableValue<boolean>(collapsed, initialCollapsed, onCollapsedChange);
  const [isMinimized, setIsMinimized] = useControllableValue<boolean>(minimized, initialMinimized, onMinimizedChange);
  const [dockState, setDockState] = useControllableValue<PanelDock>(dock, initialDock, onDockChange);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const boundsRef = useRef<HTMLElement | null>(null);
  const [containerElement, setContainerElement] = useState<HTMLElement | null>(null);
  const [dockCandidate, setDockCandidate] = useState<PanelDock | null>(null);
  const snapScope = containerId ?? 'viewport';
  const stackSnapConfig = stack?.getSnapConfig();
  const resolvedSnapEnabled = snapEnabled ?? stackSnapConfig?.snapEnabled ?? true;
  const resolvedSnapDistance = snapDistance ?? stackSnapConfig?.snapDistance ?? DEFAULT_SNAP_DISTANCE;
  const resolvedSnapTargets = snapTargets ?? stackSnapConfig?.snapTargets ?? ['panels', 'viewport'];
  const resolvedSnapLines = snapLines ?? stackSnapConfig?.snapLines ?? true;
  const reservedBottomInsetRaw = stack?.getReservedBottomInset(snapScope) ?? 0;
  const reservedBottomInset = Number.isFinite(reservedBottomInsetRaw) ? Math.max(0, reservedBottomInsetRaw) : 0;

  const lastFreePositionRef = useRef<PanelPosition>(
    persistedLayout?.lastFreePosition ?? persistedLayout?.position ?? initialPosition
  );
  const lastFreeSizeRef = useRef<PanelSize>(
    persistedLayout?.lastFreeSize ?? persistedLayout?.size ?? initialSize
  );
  const previousDraggingRef = useRef(false);

  useLayoutEffect(() => {
    if (!containerId || typeof document === 'undefined') {
      setContainerElement(null);
      return;
    }

    setContainerElement(document.getElementById(containerId));
  }, [containerId]);

  const isContained = Boolean(containerElement);
  boundsRef.current = containerElement;

  const {
    position: activePosition,
    isDragging,
    onDragPointerDown,
    clampToBounds,
    setPosition
  } = useDraggablePanel({
    id,
    open,
    panelRef,
    boundsRef,
    disabled: false,
    position,
    defaultPosition: initialPosition,
    onPositionChange,
    snapEnabled: resolvedSnapEnabled,
    snapDistance: resolvedSnapDistance,
    snapTargets: resolvedSnapTargets,
    findSnapPosition: stack?.findSnapPosition,
    onSnapGuidesChange: resolvedSnapLines
      ? (guides) => {
          const boundsRect = boundsRef.current?.getBoundingClientRect();
          stack?.setSnapGuides(
            guides,
            snapScope,
            boundsRect
              ? {
                  left: boundsRect.left,
                  top: boundsRect.top,
                  width: boundsRect.width,
                  height: boundsRect.height
                }
              : {
                  left: 0,
                  top: 0,
                  width: typeof window === 'undefined' ? 0 : window.innerWidth,
                  height: typeof window === 'undefined' ? 0 : window.innerHeight
                }
          );
        }
      : undefined,
    snapScope,
    onRectChange: (rect) => stack?.setPanelRect({ id, rect, scope: snapScope })
  });

  const {
    size: activeSize,
    isResizing,
    onResizePointerDown,
    clampSizeToBounds,
    setSize
  } = useResizablePanel({
    id,
    open,
    panelRef,
    boundsRef,
    size,
    defaultSize: initialSize,
    minWidth,
    minHeight,
    disabled: !resizable || isCollapsed || dockState !== 'free',
    onSizeChange,
    position: activePosition,
    onPositionChange: setPosition,
    snapEnabled: resolvedSnapEnabled,
    snapDistance: resolvedSnapDistance,
    snapTargets: resolvedSnapTargets,
    findSnapPosition: stack?.findSnapPosition,
    onSnapGuidesChange: resolvedSnapLines
      ? (guides) => {
          const boundsRect = boundsRef.current?.getBoundingClientRect();
          stack?.setSnapGuides(
            guides,
            snapScope,
            boundsRect
              ? {
                  left: boundsRect.left,
                  top: boundsRect.top,
                  width: boundsRect.width,
                  height: boundsRect.height
                }
              : {
                  left: 0,
                  top: 0,
                  width: typeof window === 'undefined' ? 0 : window.innerWidth,
                  height: typeof window === 'undefined' ? 0 : window.innerHeight
                }
          );
        }
      : undefined,
    snapScope,
    onRectChange: (rect) => stack?.setPanelRect({ id, rect, scope: snapScope })
  });

  useEffect(() => {
    if (!open || !modal) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modal, onOpenChange, open]);

  useEffect(() => {
    if (!stack) {
      return;
    }
    if (!open || isMinimized) {
      stack.clearPanelRect(id);
      stack.setSnapGuides(null, null);
      return;
    }
    stack.setPanelRect({
      id,
      rect: { x: activePosition.x, y: activePosition.y, width: activeSize.width, height: activeSize.height },
      scope: snapScope
    });
  }, [activePosition.x, activePosition.y, activeSize.height, activeSize.width, id, isMinimized, open, snapScope, stack]);

  useEffect(() => {
    if (!open) {
      return;
    }
    clampToBounds();
    clampSizeToBounds();
  }, [activeSize.width, activeSize.height, clampSizeToBounds, clampToBounds, dockState, isCollapsed, open]);

  useEffect(() => {
    if (!open || dockState !== 'free' || !isDragging) {
      setDockCandidate(null);
      return;
    }

    const bounds = getBoundsRect(boundsRef.current, reservedBottomInset);
    const maxX = Math.max(0, bounds.width - activeSize.width);
    const maxY = Math.max(0, bounds.height - activeSize.height);

    let nextCandidate: PanelDock | null = null;
    if (activePosition.x <= snapThreshold) {
      nextCandidate = 'left';
    } else if (activePosition.x >= maxX - snapThreshold) {
      nextCandidate = 'right';
    } else if (activePosition.y >= maxY - snapThreshold) {
      nextCandidate = 'bottom';
    }

    setDockCandidate(nextCandidate);
  }, [activePosition.x, activePosition.y, activeSize.height, activeSize.width, dockState, isDragging, snapThreshold, open, reservedBottomInset]);

  useEffect(() => {
    if (previousDraggingRef.current && !isDragging && dockCandidate && dockState === 'free') {
      lastFreePositionRef.current = activePosition;
      lastFreeSizeRef.current = activeSize;
      setDockState(dockCandidate);
      setDockCandidate(null);
    }
    previousDraggingRef.current = isDragging;
  }, [activePosition, activeSize, dockCandidate, dockState, isDragging, setDockState]);

  useEffect(() => {
    if (!isDragging && !isResizing) {
      stack?.setSnapGuides(null, null);
    }
  }, [isDragging, isResizing, stack]);

  useEffect(() => {
    if (!persist) {
      return;
    }

    saveLayout(resolvedPersistKey, storage, {
      position: activePosition,
      size: activeSize,
      collapsed: isCollapsed,
      dock: dockState,
      lastFreePosition: lastFreePositionRef.current,
      lastFreeSize: lastFreeSizeRef.current
    });
  }, [
    activePosition,
    activeSize,
    dockState,
    isCollapsed,
    persist,
    resolvedPersistKey,
    storage
  ]);

  const getPanelLayout = useCallback((): PanelLayout => {
    return {
      id,
      open,
      dock: dockState,
      collapsed: isCollapsed,
      position: activePosition,
      size: activeSize,
      zIndex: stackZIndex,
      lastFreePosition: lastFreePositionRef.current,
      lastFreeSize: lastFreeSizeRef.current
    };
  }, [activePosition, activeSize, dockState, id, isCollapsed, open, stackZIndex]);

  const applyPanelLayout = useCallback(
    (layout: PanelLayout, options?: { merge?: boolean }) => {
      const merge = options?.merge ?? false;

      const nextOpen = merge ? layout.open ?? open : layout.open;
      if (typeof nextOpen === 'boolean' && nextOpen !== open) {
        onOpenChange(nextOpen);
      }

      const nextCollapsed = merge ? layout.collapsed ?? isCollapsed : layout.collapsed;
      if (typeof nextCollapsed === 'boolean' && nextCollapsed !== isCollapsed) {
        setIsCollapsed(nextCollapsed);
      }

      const nextDock = merge ? layout.dock ?? dockState : layout.dock;
      if (nextDock && nextDock !== dockState) {
        setDockState(nextDock);
      }

      if (layout.lastFreePosition) {
        lastFreePositionRef.current = layout.lastFreePosition;
      }
      if (layout.lastFreeSize) {
        lastFreeSizeRef.current = layout.lastFreeSize;
      }

      const nextPosition = merge ? layout.position ?? activePosition : layout.position;
      const nextSize = merge ? layout.size ?? activeSize : layout.size;
      if (nextPosition) {
        setPosition(nextPosition);
      }
      if (nextSize) {
        setSize(nextSize, nextPosition ?? activePosition);
      }
    },
    [
      activePosition,
      activeSize,
      dockState,
      isCollapsed,
      onOpenChange,
      open,
      setDockState,
      setIsCollapsed,
      setPosition,
      setSize
    ]
  );

  useEffect(() => {
    stack?.registerPanelMeta({
      id,
      title,
      minimized: isMinimized,
      open,
      onMinimizedChange: setIsMinimized,
      onOpenChange,
      getLayout: getPanelLayout,
      applyLayout: applyPanelLayout
    });
  }, [applyPanelLayout, getPanelLayout, id, isMinimized, onOpenChange, open, setIsMinimized, stack, title]);

  useEffect(() => {
    if (dockState === 'free') {
      return;
    }

    lastFreePositionRef.current = activePosition;
    lastFreeSizeRef.current = activeSize;
  }, [activePosition, activeSize, dockState]);

  const undockPanel = () => {
    if (dockState === 'free') {
      return;
    }
    setDockState('free');
    setPosition(lastFreePositionRef.current);
    setSize(lastFreeSizeRef.current, lastFreePositionRef.current);
  };

  if (!open) {
    return null;
  }

  if (isMinimized) {
    return null;
  }

  if (containerId && !containerElement) {
    return null;
  }

  const bounds = getBoundsRect(boundsRef.current, reservedBottomInset);
  const panelStyle: CSSProperties =
    dockState === 'free'
      ? {
          ...style,
          zIndex: resolvedPanelZIndex,
          minWidth,
          minHeight: isCollapsed ? undefined : minHeight,
          width: activeSize.width,
          height: isCollapsed ? undefined : activeSize.height,
          left: 0,
          top: 0,
          transform: `translate3d(${activePosition.x}px, ${activePosition.y}px, 0)`
        }
      : {
          ...style,
          zIndex: resolvedPanelZIndex,
          ...createDockedStyle(dockState, bounds, dockSize, isContained)
        };

  const headerPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    bringToFront();
    if (dockState !== 'free') {
      undockPanel();
      return;
    }
    onDragPointerDown(event);
  };

  const panelNode = (
    <>
      {modal ? (
        <div
          className={['lu-floating-overlay', isContained ? 'is-contained' : ''].filter(Boolean).join(' ')}
          style={{ zIndex: resolvedOverlayZIndex }}
          aria-hidden="true"
          onClick={() => {
            if (closeOnBackdrop) {
              onOpenChange(false);
            }
          }}
        />
      ) : null}

      {dockCandidate ? (
        <div
          className={['lu-dock-preview', isContained ? 'is-contained' : ''].filter(Boolean).join(' ')}
          style={getDockPreviewStyle(dockCandidate, bounds)}
          aria-hidden="true"
        />
      ) : null}

      <section
        ref={panelRef}
        id={id}
        role={modal ? 'dialog' : 'region'}
        aria-modal={modal ? true : undefined}
        aria-label={title}
        className={[
          'lu-floating-panel',
          'lu-card',
          isContained ? 'is-contained' : '',
          isDragging ? 'is-dragging' : '',
          isResizing ? 'is-resizing' : '',
          dockState !== 'free' ? 'lu-docked' : '',
          isCollapsed ? 'lu-floating-panel__collapsed' : '',
          className ?? ''
        ]
          .filter(Boolean)
          .join(' ')}
        style={panelStyle}
        onPointerDown={() => bringToFront()}
      >
        <header className="lu-floating-panel__header" onPointerDown={headerPointerDown}>
          <div className="lu-floating-panel__grip" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="lu-floating-panel__titles">
            <strong className="lu-floating-panel__title">{title}</strong>
            {subtitle ? <span className="lu-floating-panel__subtitle">{subtitle}</span> : null}
          </div>
          {rightHeaderSlot ? <div className="lu-floating-panel__right">{rightHeaderSlot}</div> : null}
          <div className="lu-floating-panel__actions">
            {dockState !== 'free' ? (
              <button
                type="button"
                className="lu-glass-action lu-glass-chip lu-focus lu-floating-panel__action-btn"
                aria-label="Undock panel"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={undockPanel}
              >
                <UiIcon icon="create" />
              </button>
            ) : null}
            <button
              type="button"
              className="lu-glass-action lu-glass-chip lu-focus lu-floating-panel__action-btn"
              aria-label="Minimize panel"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => setIsMinimized(true)}
            >
              <UiIcon icon="minimize" />
            </button>
            {collapsible ? (
              <button
                type="button"
                className="lu-glass-action lu-glass-chip lu-focus lu-floating-panel__action-btn"
                aria-label={isCollapsed ? 'Expand panel' : 'Collapse panel'}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => setIsCollapsed(!isCollapsed)}
              >
                <UiIcon
                  icon="chevron-down"
                  className={['lu-floating-panel__chevron', isCollapsed ? 'is-open' : ''].filter(Boolean).join(' ')}
                />
              </button>
            ) : null}
            <button
              type="button"
              className="lu-glass-action lu-glass-chip lu-focus lu-floating-panel__action-btn is-close"
              aria-label="Close panel"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => onOpenChange(false)}
            >
              <UiIcon icon="close" />
            </button>
          </div>
        </header>

        {!isCollapsed ? <div className="lu-floating-panel__body">{children}</div> : null}
        {!isCollapsed && footer ? <footer className="lu-floating-panel__footer">{footer}</footer> : null}

        {resizable && !isCollapsed && dockState === 'free'
          ? resizeHandles.map((handle) => (
              <span
                key={handle}
                className={`lu-panel-resize-handle is-${handle}`}
                onPointerDown={(event) => onResizePointerDown(handle, event)}
                aria-hidden="true"
              />
            ))
          : null}
      </section>
    </>
  );

  if (containerElement) {
    return createPortal(panelNode, containerElement);
  }

  return panelNode;
}
