import { FloatingPanel, MinimizationBar, PanelStackProvider } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsMinimizationBarStory() {
  const [openA, setOpenA] = useState(true);
  const [openB, setOpenB] = useState(true);
  const [openC, setOpenC] = useState(true);

  return (
    <PanelStackProvider>
      <div id="floating-panel-min-host" style={{ minHeight: 680, position: 'relative', paddingBottom: 76 }}>
        <FloatingPanel
          id="min-panel-a"
          containerId="floating-panel-min-host"
          title="Properties"
          subtitle="Panel A"
          open={openA}
          onOpenChange={setOpenA}
          defaultPosition={{ x: 24, y: 84 }}
          defaultSize={{ width: 320, height: 240 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Minimize from header button.</p>
        </FloatingPanel>
        <FloatingPanel
          id="min-panel-b"
          containerId="floating-panel-min-host"
          title="Selection"
          subtitle="Panel B"
          open={openB}
          onOpenChange={setOpenB}
          defaultPosition={{ x: 120, y: 140 }}
          defaultSize={{ width: 320, height: 240 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Restore from minimization bar.</p>
        </FloatingPanel>
        <FloatingPanel
          id="min-panel-c"
          containerId="floating-panel-min-host"
          title="Validation"
          subtitle="Panel C"
          open={openC}
          onOpenChange={setOpenC}
          defaultPosition={{ x: 216, y: 196 }}
          defaultSize={{ width: 320, height: 240 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Close directly from bar optional action.</p>
        </FloatingPanel>

        <MinimizationBar containerId="floating-panel-min-host" />
      </div>
    </PanelStackProvider>
  );
}
