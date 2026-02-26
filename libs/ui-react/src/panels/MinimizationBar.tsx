import { useContext, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { UiIcon } from '../icons';
import { PanelStackContext } from './PanelStackContext';

export type MinimizationBarProps = {
  containerId?: string;
  className?: string;
};

export function MinimizationBar({ containerId, className }: MinimizationBarProps) {
  const stack = useContext(PanelStackContext);
  const setMinimizationBarMetrics = stack?.setMinimizationBarMetrics;
  const container = containerId && typeof document !== 'undefined' ? document.getElementById(containerId) : null;
  const isContained = Boolean(container);
  const panels = stack?.minimizedPanels ?? [];
  const barRef = useRef<HTMLElement | null>(null);
  const scope = containerId ?? 'viewport';

  useLayoutEffect(() => {
    if (!setMinimizationBarMetrics) {
      return;
    }
    const node = barRef.current;
    if (!node || panels.length === 0) {
      setMinimizationBarMetrics({ scope, active: false, height: 0 });
      return;
    }

    const report = () => {
      setMinimizationBarMetrics({ scope, active: true, height: node.getBoundingClientRect().height });
    };

    report();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(report) : null;
    observer?.observe(node);
    return () => {
      observer?.disconnect();
      setMinimizationBarMetrics({ scope, active: false, height: 0 });
    };
  }, [panels.length, scope, setMinimizationBarMetrics]);

  if (!stack || panels.length === 0) {
    return null;
  }

  const bar = (
    <aside ref={barRef} className={['lu-min-bar', isContained ? 'is-contained' : '', className ?? ''].filter(Boolean).join(' ')}>
      <div className="lu-min-bar-track">
        {panels.map((panel) => (
          <div key={panel.id} className="lu-min-item-wrap">
            <button
              type="button"
              className="lu-min-item lu-glass-chip lu-focus"
              onClick={() => stack.restore(panel.id)}
              aria-label={`Restore ${panel.title}`}
              title={panel.title}
            >
              <UiIcon icon="create" />
              <span className="lu-min-item-label">{panel.title}</span>
            </button>
            <button
              type="button"
              className="lu-min-item-close lu-focus"
              onClick={() => stack.closePanel(panel.id)}
              aria-label={`Close ${panel.title}`}
              title="Close"
            >
              <UiIcon icon="close" size={14} />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );

  if (container) {
    return createPortal(bar, container);
  }

  return bar;
}
