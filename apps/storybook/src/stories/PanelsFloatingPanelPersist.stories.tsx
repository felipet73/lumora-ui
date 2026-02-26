import { FloatingPanel } from '@lumora/ui-react';
import { useMemo, useState } from 'react';

export function PanelsFloatingPanelPersistStory() {
  const [open, setOpen] = useState(true);
  const key = useMemo(() => 'story:panel:persist', []);

  return (
    <div id="floating-panel-persist-host" style={{ minHeight: 560, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-persist"
        containerId="floating-panel-persist-host"
        title="Persist Layout"
        subtitle="Move/resize, then refresh story"
        open={open}
        onOpenChange={setOpen}
        defaultSize={{ width: 410, height: 340 }}
        persist
        persistKey={key}
      >
        <div style={{ display: 'grid', gap: 8 }}>
          <p style={{ margin: 0, color: 'var(--text2)' }}>
            Layout (position, size, dock, collapsed) is stored in localStorage by panel id/key.
          </p>
          <code style={{ color: 'var(--text)' }}>{key}</code>
        </div>
      </FloatingPanel>
    </div>
  );
}
