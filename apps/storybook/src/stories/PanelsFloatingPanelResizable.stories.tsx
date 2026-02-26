import { FloatingPanel } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelResizableStory() {
  const [open, setOpen] = useState(true);

  return (
    <div id="floating-panel-resizable-host" style={{ minHeight: 560, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-resizable"
        containerId="floating-panel-resizable-host"
        title="Resizable Inspector"
        subtitle="Drag header + resize corner"
        open={open}
        onOpenChange={setOpen}
        defaultSize={{ width: 420, height: 360 }}
        minWidth={300}
        minHeight={220}
        resizable
        resizeHandles={['e', 's', 'se']}
        persistKey="story:panel:resizable"
      >
        <div style={{ display: 'grid', gap: 10 }}>
          <p style={{ margin: 0, color: 'var(--text2)' }}>
            Resize from right/bottom/corner. Min size is enforced.
          </p>
          <label className="lu-input-shell">
            <span className="lu-input-label">Name</span>
            <input className="lu-input-base lu-focus" defaultValue="IfcWall_214" />
          </label>
        </div>
      </FloatingPanel>
    </div>
  );
}
