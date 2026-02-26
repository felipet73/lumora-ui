import { FloatingPanel } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelCollapsedStory() {
  const [open, setOpen] = useState(true);
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div id="floating-panel-collapsed-host" style={{ minHeight: 260, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-collapsed"
        title="Selection"
        subtitle="12 elements"
        containerId="floating-panel-collapsed-host"
        open={open}
        onOpenChange={setOpen}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        defaultPosition={{ x: 48, y: 80 }}
      >
        <div>Hidden while collapsed.</div>
      </FloatingPanel>
    </div>
  );
}
