import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { PanelPosition, UseDraggablePanelArgs, UseDraggablePanelResult } from './types';

const DRAG_THRESHOLD_PX = 4;

function getBoundsRect(bounds: HTMLElement | null) {
  if (typeof window === 'undefined') {
    return { left: 0, top: 0, width: 0, height: 0 };
  }
  const boundsRect = bounds?.getBoundingClientRect();
  return {
    left: boundsRect?.left ?? 0,
    top: boundsRect?.top ?? 0,
    width: boundsRect?.width ?? window.innerWidth,
    height: boundsRect?.height ?? window.innerHeight
  };
}

function clampPosition(next: PanelPosition, panelSize: { width: number; height: number }, bounds: { width: number; height: number }) {
  return {
    x: Math.max(0, Math.min(next.x, Math.max(0, bounds.width - panelSize.width))),
    y: Math.max(0, Math.min(next.y, Math.max(0, bounds.height - panelSize.height)))
  };
}

export function useDraggablePanel({
  id,
  open,
  panelRef,
  boundsRef,
  disabled,
  position,
  defaultPosition,
  onPositionChange,
  size,
  snapEnabled,
  snapDistance,
  snapTargets,
  findSnapPosition,
  onSnapGuidesChange,
  snapScope,
  onRectChange
}: UseDraggablePanelArgs): UseDraggablePanelResult {
  const isControlled = position !== undefined;
  const [internalPosition, setInternalPosition] = useState<PanelPosition>(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);
  const positionRef = useRef(isControlled ? (position as PanelPosition) : defaultPosition);

  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    activated: false
  });
  const frameRef = useRef<number | null>(null);
  const latestEventRef = useRef<PointerEvent | null>(null);

  const activePosition = isControlled ? (position as PanelPosition) : internalPosition;

  useEffect(() => {
    positionRef.current = activePosition;
  }, [activePosition]);

  useEffect(() => {
    if (!open || isControlled) {
      return;
    }
    setInternalPosition((prev) => prev ?? defaultPosition);
  }, [defaultPosition, isControlled, open]);

  const updatePosition = useCallback(
    (next: PanelPosition, applySnap = true) => {
      const boundsRect = getBoundsRect(boundsRef.current);
      const panelRect = panelRef.current?.getBoundingClientRect();
      const resolvedSize = size ?? { width: panelRect?.width ?? 0, height: panelRect?.height ?? 0 };
      const clamped = clampPosition(next, resolvedSize, boundsRect);
      const shouldSnap = applySnap && snapEnabled && findSnapPosition && snapTargets.length > 0;

      const snapped = shouldSnap
        ? findSnapPosition({
            id,
            proposedRect: { x: clamped.x, y: clamped.y, width: resolvedSize.width, height: resolvedSize.height },
            scope: snapScope,
            bounds: { width: boundsRect.width, height: boundsRect.height },
            snapDistance,
            snapTargets
          })
        : null;

      const finalPosition = snapped
        ? clampPosition({ x: snapped.rect.x, y: snapped.rect.y }, resolvedSize, boundsRect)
        : clamped;

      onSnapGuidesChange?.(snapped?.guides ?? null);
      onRectChange?.({ x: finalPosition.x, y: finalPosition.y, width: resolvedSize.width, height: resolvedSize.height });

      if (isControlled) {
        if (positionRef.current.x === finalPosition.x && positionRef.current.y === finalPosition.y) {
          return;
        }
        positionRef.current = finalPosition;
        onPositionChange?.(finalPosition);
        return;
      }

      setInternalPosition((prev) => {
        if (prev.x === finalPosition.x && prev.y === finalPosition.y) {
          return prev;
        }
        positionRef.current = finalPosition;
        onPositionChange?.(finalPosition);
        return finalPosition;
      });
    },
    [
      boundsRef,
      findSnapPosition,
      id,
      isControlled,
      onPositionChange,
      onRectChange,
      onSnapGuidesChange,
      size,
      snapDistance,
      snapEnabled,
      snapScope,
      snapTargets
    ]
  );

  const clampToBounds = useCallback(() => {
    updatePosition(positionRef.current, false);
  }, [updatePosition]);

  const stopRaf = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const onDragPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (disabled || event.button !== 0) {
        return;
      }
      const panel = panelRef.current;
      if (!panel) {
        return;
      }
      const boundsRect = getBoundsRect(boundsRef.current);
      const panelRect = panel.getBoundingClientRect();

      dragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        offsetX: event.clientX - panelRect.left,
        offsetY: event.clientY - panelRect.top,
        activated: false
      };

      const target = event.currentTarget;
      target.setPointerCapture(event.pointerId);

      const processLatest = () => {
        frameRef.current = null;
        const moveEvent = latestEventRef.current;
        if (!moveEvent || moveEvent.pointerId !== dragRef.current.pointerId) {
          return;
        }

        const deltaX = Math.abs(moveEvent.clientX - dragRef.current.startX);
        const deltaY = Math.abs(moveEvent.clientY - dragRef.current.startY);

        if (!dragRef.current.activated && deltaX + deltaY >= DRAG_THRESHOLD_PX) {
          dragRef.current.activated = true;
          setIsDragging(true);
        }

        if (!dragRef.current.activated) {
          return;
        }

        updatePosition({
          x: moveEvent.clientX - boundsRect.left - dragRef.current.offsetX,
          y: moveEvent.clientY - boundsRect.top - dragRef.current.offsetY
        });
      };

      const handlePointerMove = (moveEvent: PointerEvent) => {
        if (moveEvent.pointerId !== dragRef.current.pointerId) {
          return;
        }
        latestEventRef.current = moveEvent;
        if (frameRef.current === null) {
          frameRef.current = requestAnimationFrame(processLatest);
        }
      };

      const finishDrag = (pointerId: number) => {
        if (pointerId !== dragRef.current.pointerId) {
          return;
        }
        stopRaf();
        latestEventRef.current = null;
        setIsDragging(false);
        onSnapGuidesChange?.(null);
        dragRef.current.pointerId = -1;
        dragRef.current.activated = false;
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerCancel);
      };

      const handlePointerUp = (upEvent: PointerEvent) => finishDrag(upEvent.pointerId);
      const handlePointerCancel = (cancelEvent: PointerEvent) => finishDrag(cancelEvent.pointerId);

      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerCancel);
    },
    [boundsRef, disabled, onSnapGuidesChange, panelRef, stopRaf, updatePosition]
  );

  useEffect(() => {
    return () => {
      stopRaf();
    };
  }, [stopRaf]);

  return useMemo(
    () => ({
      position: activePosition,
      isDragging,
      onDragPointerDown,
      clampToBounds,
      setPosition: updatePosition
    }),
    [activePosition, clampToBounds, isDragging, onDragPointerDown, updatePosition]
  );
}
