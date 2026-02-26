import { FloatingPanel } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelMultiStory() {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [bottomOpen, setBottomOpen] = useState(true);

  return (
    <div id="floating-panel-multi-host" style={{ minHeight: 620, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-multi-a"
        containerId="floating-panel-multi-host"
        title="Properties"
        subtitle="Panel A"
        open={leftOpen}
        onOpenChange={setLeftOpen}
        persistKey="story:panel:multi:a"
        defaultPosition={{ x: 18, y: 80 }}
        defaultSize={{ width: 320, height: 300 }}
      >
        <p style={{ margin: 0, color: 'var(--text2)' }}>Panel A persists independently.</p>
      </FloatingPanel>

      <FloatingPanel
        id="floating-panel-multi-b"
        containerId="floating-panel-multi-host"
        title="Selection"
        subtitle="Panel B"
        open={rightOpen}
        onOpenChange={setRightOpen}
        persistKey="story:panel:multi:b"
        defaultPosition={{ x: 360, y: 120 }}
        defaultSize={{ width: 320, height: 260 }}
      >
        <p style={{ margin: 0, color: 'var(--text2)' }}>Panel B persists independently.</p>
      </FloatingPanel>

      <FloatingPanel
        id="floating-panel-multi-c"
        containerId="floating-panel-multi-host"
        title="Validation"
        subtitle="Panel C"
        open={bottomOpen}
        onOpenChange={setBottomOpen}
        persistKey="story:panel:multi:c"
        defaultPosition={{ x: 120, y: 400 }}
        defaultSize={{ width: 360, height: 180 }}
      >
        <p style={{ margin: 0, color: 'var(--text2)' }}>Panel C persists independently.</p>
      </FloatingPanel>
    </div>
  );
}
