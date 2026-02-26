import { useContext, useEffect } from 'react';
import { PanelStackContext } from './PanelStackContext';

const FALLBACK_ZINDEX = 220;

export function usePanelZIndex(id: string) {
  const context = useContext(PanelStackContext);
  const registerPanel = context?.registerPanel;
  const unregisterPanel = context?.unregisterPanel;

  useEffect(() => {
    if (!registerPanel || !unregisterPanel) {
      return;
    }
    registerPanel(id);
    return () => {
      unregisterPanel(id);
    };
  }, [id, registerPanel, unregisterPanel]);

  return {
    zIndex: context ? context.getZIndex(id) : FALLBACK_ZINDEX,
    bringToFront: () => {
      context?.bringToFront(id);
    }
  };
}
