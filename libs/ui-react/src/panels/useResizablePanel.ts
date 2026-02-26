import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { PanelPosition, PanelSize, ResizeHandle, UseResizablePanelArgs, UseResizablePanelResult } from './types';

function getBoundsRect(bounds: HTMLElement | null) {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 };
  }
  const boundsRect = bounds?.getBoundingClientRect();
  return {
    width: boundsRect?.width ?? window.innerWidth,
    height: boundsRect?.height ?? window.innerHeight
  };
}

function clampPosition(next: PanelPosition, bounds: { width: number; height: number }, minWidth: number, minHeight: number): PanelPosition {
  return {
    x: Math.max(0, Math.min(next.x, Math.max(0, bounds.width - minWidth))),
    y: Math.max(0, Math.min(next.y, Math.max(0, bounds.height - minHeight)))
  };
}

function clampSize(
  next: PanelSize,
  bounds: { width: number; height: number },
  position: PanelPosition,
  minWidth: number,
  minHeight: number
): PanelSize {
  const maxWidth = Math.max(minWidth, bounds.width - position.x);
  const maxHeight = Math.max(minHeight, bounds.height - position.y);

  return {
    width: Math.max(minWidth, Math.min(next.width, maxWidth)),
    height: Math.max(minHeight, Math.min(next.height, maxHeight))
  };
}

export function useResizablePanel({
  id,
  open,
  panelRef,
  boundsRef,
  size,
  defaultSize,
  minWidth,
  minHeight,
  disabled,
  onSizeChange,
  position,
  onPositionChange,
  snapEnabled,
  snapDistance,
  snapTargets,
  findSnapPosition,
  onSnapGuidesChange,
  snapScope,
  onRectChange
}: UseResizablePanelArgs): UseResizablePanelResult {
  const isControlled = size !== undefined;
  const [internalSize, setInternalSize] = useState<PanelSize>(defaultSize);
  const [isResizing, setIsResizing] = useState(false);
  const activeSize = isControlled ? (size as PanelSize) : internalSize;
  const activeSizeRef = useRef(activeSize);

  const resizeRef = useRef({
    pointerId: -1,
    handle: 'se' as ResizeHandle,
    startX: 0,
    startY: 0,
    startWidth: 0,
    startHeight: 0,
    startPosition: { x: 0, y: 0 }
  });
  const frameRef = useRef<number | null>(null);
  const latestEventRef = useRef<PointerEvent | null>(null);

  useEffect(() => {
    activeSizeRef.current = activeSize;
  }, [activeSize]);

  useEffect(() => {
    if (!open || isControlled) {
      return;
    }
    setInternalSize(defaultSize);
  }, [defaultSize, isControlled, open]);

  const setSize = useCallback(
    (next: PanelSize, nextPosition?: PanelPosition) => {
      const bounds = getBoundsRect(boundsRef.current);
      const clamped = clampSize(next, bounds, nextPosition ?? position, minWidth, minHeight);
      onRectChange?.({
        x: (nextPosition ?? position).x,
        y: (nextPosition ?? position).y,
        width: clamped.width,
        height: clamped.height
      });

      if (isControlled) {
        if (clamped.width === activeSizeRef.current.width && clamped.height === activeSizeRef.current.height) {
          return;
        }
        onSizeChange?.(clamped);
        return;
      }

      setInternalSize((prev) => {
        if (prev.width === clamped.width && prev.height === clamped.height) {
          return prev;
        }
        onSizeChange?.(clamped);
        return clamped;
      });
    },
    [boundsRef, isControlled, minHeight, minWidth, onRectChange, onSizeChange, position]
  );

  const clampSizeToBounds = useCallback(() => {
    setSize(activeSizeRef.current);
  }, [setSize]);

  const stopRaf = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const onResizePointerDown = useCallback(
    (handle: ResizeHandle, event: ReactPointerEvent<HTMLElement>) => {
      if (disabled || event.button !== 0) {
        return;
      }
      const panel = panelRef.current;
      if (!panel) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const panelRect = panel.getBoundingClientRect();
      resizeRef.current = {
        pointerId: event.pointerId,
        handle,
        startX: event.clientX,
        startY: event.clientY,
        startWidth: panelRect.width,
        startHeight: panelRect.height,
        startPosition: position
      };
      setIsResizing(true);

      const target = event.currentTarget;
      target.setPointerCapture(event.pointerId);

      const processLatest = () => {
        frameRef.current = null;
        const moveEvent = latestEventRef.current;
        if (!moveEvent || moveEvent.pointerId !== resizeRef.current.pointerId) {
          return;
        }

        const deltaX = moveEvent.clientX - resizeRef.current.startX;
        const deltaY = moveEvent.clientY - resizeRef.current.startY;
        const bounds = getBoundsRect(boundsRef.current);

        let nextWidth = resizeRef.current.startWidth;
        let nextHeight = resizeRef.current.startHeight;
        let nextX = resizeRef.current.startPosition.x;
        let nextY = resizeRef.current.startPosition.y;

        if (handle.includes('e')) {
          nextWidth = resizeRef.current.startWidth + deltaX;
        }
        if (handle.includes('s')) {
          nextHeight = resizeRef.current.startHeight + deltaY;
        }
        if (handle.includes('w')) {
          nextWidth = resizeRef.current.startWidth - deltaX;
          nextX = resizeRef.current.startPosition.x + deltaX;
        }
        if (handle.includes('n')) {
          nextHeight = resizeRef.current.startHeight - deltaY;
          nextY = resizeRef.current.startPosition.y + deltaY;
        }

        const clampedPosition = clampPosition({ x: nextX, y: nextY }, bounds, minWidth, minHeight);
        if (clampedPosition.x !== nextX && handle.includes('w')) {
          nextWidth -= clampedPosition.x - nextX;
          nextX = clampedPosition.x;
        }
        if (clampedPosition.y !== nextY && handle.includes('n')) {
          nextHeight -= clampedPosition.y - nextY;
          nextY = clampedPosition.y;
        }

        let nextPosition = { x: nextX, y: nextY };
        let nextSize = clampSize({ width: nextWidth, height: nextHeight }, bounds, nextPosition, minWidth, minHeight);

        if (snapEnabled && findSnapPosition && snapTargets.length > 0) {
          const snapped = findSnapPosition({
            id,
            proposedRect: {
              x: nextPosition.x,
              y: nextPosition.y,
              width: nextSize.width,
              height: nextSize.height
            },
            scope: snapScope,
            bounds,
            snapDistance,
            snapTargets
          });
          onSnapGuidesChange?.(snapped.guides ?? null);
          const snappedRect = { ...snapped.rect };
          if (!handle.includes('w')) {
            const snappedRight = snappedRect.x + snappedRect.width;
            snappedRect.x = nextPosition.x;
            if (handle.includes('e')) {
              snappedRect.width = snappedRight - nextPosition.x;
            }
          }
          if (!handle.includes('n')) {
            const snappedBottom = snappedRect.y + snappedRect.height;
            snappedRect.y = nextPosition.y;
            if (handle.includes('s')) {
              snappedRect.height = snappedBottom - nextPosition.y;
            }
          }

          nextPosition = clampPosition({ x: snappedRect.x, y: snappedRect.y }, bounds, minWidth, minHeight);
          nextSize = clampSize({ width: snappedRect.width, height: snappedRect.height }, bounds, nextPosition, minWidth, minHeight);
        } else {
          onSnapGuidesChange?.(null);
        }

        setSize(nextSize, nextPosition);
        if (onPositionChange && (handle.includes('w') || handle.includes('n'))) {
          onPositionChange(nextPosition);
        }
      };

      const onMove = (moveEvent: PointerEvent) => {
        if (moveEvent.pointerId !== resizeRef.current.pointerId) {
          return;
        }
        latestEventRef.current = moveEvent;
        if (frameRef.current === null) {
          frameRef.current = requestAnimationFrame(processLatest);
        }
      };

      const onFinish = (pointerId: number) => {
        if (pointerId !== resizeRef.current.pointerId) {
          return;
        }
        stopRaf();
        latestEventRef.current = null;
        setIsResizing(false);
        onSnapGuidesChange?.(null);
        resizeRef.current.pointerId = -1;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onCancel);
      };

      const onUp = (upEvent: PointerEvent) => onFinish(upEvent.pointerId);
      const onCancel = (cancelEvent: PointerEvent) => onFinish(cancelEvent.pointerId);

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onCancel);
    },
    [
      boundsRef,
      disabled,
      findSnapPosition,
      id,
      minHeight,
      minWidth,
      onPositionChange,
      onSnapGuidesChange,
      panelRef,
      position,
      setSize,
      snapDistance,
      snapEnabled,
      snapScope,
      snapTargets,
      stopRaf
    ]
  );

  useEffect(() => {
    return () => {
      stopRaf();
    };
  }, [stopRaf]);

  return useMemo(
    () => ({
      size: activeSize,
      isResizing,
      onResizePointerDown,
      clampSizeToBounds,
      setSize
    }),
    [activeSize, clampSizeToBounds, isResizing, onResizePointerDown, setSize]
  );
}
