import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type PropsWithChildren,
  type WheelEvent
} from 'react';

export type ToolbarStripProps = PropsWithChildren<{
  className?: string;
}>;

const SCROLL_STEP = 180;

export function ToolbarStrip({ children, className = '' }: ToolbarStripProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 0
  });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const element = viewportRef.current;
    if (!element) {
      return;
    }
    const max = element.scrollWidth - element.clientWidth;
    setCanScrollLeft(element.scrollLeft > 1);
    setCanScrollRight(max - element.scrollLeft > 1);
  }, []);

  useEffect(() => {
    updateScrollState();
    const element = viewportRef.current;
    if (!element) {
      return;
    }
    const onScroll = () => updateScrollState();
    element.addEventListener('scroll', onScroll, { passive: true });
    const resize = new ResizeObserver(() => updateScrollState());
    resize.observe(element);
    return () => {
      element.removeEventListener('scroll', onScroll);
      resize.disconnect();
    };
  }, [children, updateScrollState]);

  const handleWheel = useCallback((event: WheelEvent<HTMLDivElement>) => {
    const element = viewportRef.current;
    if (!element) {
      return;
    }
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
      return;
    }
    event.preventDefault();
    element.scrollLeft += event.deltaY;
  }, []);

  const handlePointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const element = viewportRef.current;
    if (!element) {
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, textarea, [role="button"], [role="menuitem"], [role="tab"]')) {
      return;
    }
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: element.scrollLeft
    };
    element.setPointerCapture(event.pointerId);
    element.classList.add('is-grabbing');
  }, []);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const element = viewportRef.current;
    const drag = dragRef.current;
    if (!element || !drag.active) {
      return;
    }
    const delta = event.clientX - drag.startX;
    element.scrollLeft = drag.startScroll - delta;
  }, []);

  const handlePointerUp = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const element = viewportRef.current;
    if (!element || !dragRef.current.active) {
      return;
    }
    dragRef.current.active = false;
    if (element.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }
    element.classList.remove('is-grabbing');
  }, []);

  const canScroll = canScrollLeft || canScrollRight;
  const stripClass = useMemo(
    () =>
      ['lu-toolbar-strip', className, canScrollLeft ? 'has-left-overflow' : '', canScrollRight ? 'has-right-overflow' : '']
        .filter(Boolean)
        .join(' '),
    [canScrollLeft, canScrollRight, className]
  );

  return (
    <div className={stripClass}>
      {canScroll ? (
        <button
          type="button"
          className={['lu-toolbar-scroll-btn', 'lu-focus', !canScrollLeft ? 'is-disabled' : ''].filter(Boolean).join(' ')}
          aria-label="Scroll toolbar left"
          disabled={!canScrollLeft}
          onClick={() => viewportRef.current?.scrollBy({ left: -SCROLL_STEP, behavior: 'smooth' })}
        >
          <ChevronLeft size={14} />
        </button>
      ) : null}
      <div
        ref={viewportRef}
        className="lu-toolbar-strip-viewport"
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="lu-toolbar-strip-content">{children}</div>
      </div>
      {canScroll ? (
        <button
          type="button"
          className={['lu-toolbar-scroll-btn', 'lu-focus', !canScrollRight ? 'is-disabled' : ''].filter(Boolean).join(' ')}
          aria-label="Scroll toolbar right"
          disabled={!canScrollRight}
          onClick={() => viewportRef.current?.scrollBy({ left: SCROLL_STEP, behavior: 'smooth' })}
        >
          <ChevronRight size={14} />
        </button>
      ) : null}
    </div>
  );
}
