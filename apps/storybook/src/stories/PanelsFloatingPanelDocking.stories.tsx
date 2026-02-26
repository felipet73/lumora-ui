import { FloatingPanel } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelDockingStory() {
  const [open, setOpen] = useState(true);

  return (
    <div id="floating-panel-dock-host" style={{ minHeight: 560, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-dock"
        containerId="floating-panel-dock-host"
        title="Dock / Snap Demo"
        subtitle="Drag panel near edges to dock"
        open={open}
        onOpenChange={setOpen}
        defaultSize={{ width: 380, height: 300 }}
        snapThreshold={24}
        dockSize={{ width: 320, height: 240 }}
        persistKey="story:panel:dock"
      >
        <div style={{ display: 'grid', gap: 8 }}>
          <p style={{ margin: 0, color: 'var(--text2)' }}>Try left/right/bottom snap.</p>
          <p style={{ margin: 0, color: 'var(--text2)' }}>Use the "o" button to undock.</p>
        </div>
      </FloatingPanel>
    </div>
  );
}
