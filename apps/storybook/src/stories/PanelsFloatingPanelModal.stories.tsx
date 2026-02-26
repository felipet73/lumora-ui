import { FloatingPanel } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelModalStory() {
  const [open, setOpen] = useState(true);

  return (
    <div id="floating-panel-modal-host" style={{ minHeight: 560, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-modal"
        title="Model warnings"
        subtitle="Validation"
        containerId="floating-panel-modal-host"
        open={open}
        onOpenChange={setOpen}
        modal
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="lu-button-base lu-focus" type="button" onClick={() => setOpen(false)}>
              Close
            </button>
            <button className="lu-button-base lu-focus" type="button">
              Resolve all
            </button>
          </div>
        }
      >
        <ul style={{ margin: 0, paddingInlineStart: 18, display: 'grid', gap: 6 }}>
          <li>IfcDoor_91: width does not match type constraints</li>
          <li>IfcWall_184: missing fire rating property</li>
          <li>IfcSpace_12: unbound geometry in level 03</li>
        </ul>
      </FloatingPanel>
    </div>
  );
}
