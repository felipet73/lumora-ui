import { FloatingPanel } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelStory() {
  const [open, setOpen] = useState(true);

  return (
    <div id="floating-panel-basic-host" style={{ minHeight: 620, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-basic"
        title="Inspector"
        subtitle="Properties"
        containerId="floating-panel-basic-host"
        open={open}
        onOpenChange={setOpen}
      >
        <div style={{ display: 'grid', gap: 10 }}>
          <label className="lu-input-shell">
            <span className="lu-input-label">Element name</span>
            <input className="lu-input-base lu-focus" defaultValue="IfcWall_184" />
          </label>
          <label className="lu-input-shell">
            <span className="lu-input-label">Class</span>
            <input className="lu-input-base lu-focus" defaultValue="IfcWall" />
          </label>
          <label className="lu-input-shell">
            <span className="lu-input-label">GUID</span>
            <input className="lu-input-base lu-focus" defaultValue="2NVL2m1z95eRDaQ8Yx1d4f" />
          </label>
        </div>
      </FloatingPanel>
    </div>
  );
}
