import { FloatingPanel, PanelStackProvider } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelStackingStory() {
  const [openA, setOpenA] = useState(true);
  const [openB, setOpenB] = useState(true);
  const [openC, setOpenC] = useState(true);

  return (
    <PanelStackProvider>
      <div id="floating-panel-stack-host" style={{ minHeight: 620, position: 'relative' }}>
        <FloatingPanel
          id="stack-panel-a"
          containerId="floating-panel-stack-host"
          title="Stack A"
          subtitle="Click to bring front"
          open={openA}
          onOpenChange={setOpenA}
          defaultPosition={{ x: 24, y: 90 }}
          defaultSize={{ width: 320, height: 260 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Panel A</p>
        </FloatingPanel>

        <FloatingPanel
          id="stack-panel-b"
          containerId="floating-panel-stack-host"
          title="Stack B"
          subtitle="Click to bring front"
          open={openB}
          onOpenChange={setOpenB}
          defaultPosition={{ x: 92, y: 130 }}
          defaultSize={{ width: 320, height: 260 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Panel B</p>
        </FloatingPanel>

        <FloatingPanel
          id="stack-panel-c"
          containerId="floating-panel-stack-host"
          title="Stack C"
          subtitle="Click to bring front"
          open={openC}
          onOpenChange={setOpenC}
          defaultPosition={{ x: 160, y: 170 }}
          defaultSize={{ width: 320, height: 260 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Panel C</p>
        </FloatingPanel>
      </div>
    </PanelStackProvider>
  );
}
