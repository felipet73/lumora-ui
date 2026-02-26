import { FloatingPanel, PanelStackProvider } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelSnappingStory() {
  const [openA, setOpenA] = useState(true);
  const [openB, setOpenB] = useState(true);
  const [openC, setOpenC] = useState(true);
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [snapLines, setSnapLines] = useState(true);

  return (
    <PanelStackProvider snapEnabled={snapEnabled} snapDistance={12} snapTargets={['panels', 'viewport']} snapLines={snapLines}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button
          type="button"
          className={['lu-glass-chip', 'lu-focus', snapEnabled ? 'is-active' : ''].join(' ')}
          onClick={() => setSnapEnabled((prev) => !prev)}
          style={{ minHeight: 32, paddingInline: 12 }}
        >
          Snap {snapEnabled ? 'On' : 'Off'}
        </button>
        <button
          type="button"
          className={['lu-glass-chip', 'lu-focus', snapLines ? 'is-active' : ''].join(' ')}
          onClick={() => setSnapLines((prev) => !prev)}
          style={{ minHeight: 32, paddingInline: 12 }}
        >
          Guides {snapLines ? 'On' : 'Off'}
        </button>
      </div>
      <div id="floating-panel-snap-host" style={{ minHeight: 640, position: 'relative' }}>
        <FloatingPanel
          id="snap-panel-a"
          containerId="floating-panel-snap-host"
          title="Panel A"
          subtitle="Snap to edges and neighbors"
          open={openA}
          onOpenChange={setOpenA}
          defaultPosition={{ x: 26, y: 88 }}
          defaultSize={{ width: 320, height: 250 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Move me close to Panel B/C or viewport edges.</p>
        </FloatingPanel>

        <FloatingPanel
          id="snap-panel-b"
          containerId="floating-panel-snap-host"
          title="Panel B"
          subtitle="Magnetic align demo"
          open={openB}
          onOpenChange={setOpenB}
          defaultPosition={{ x: 390, y: 120 }}
          defaultSize={{ width: 300, height: 240 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Snapping aligns left/right/top/bottom edges.</p>
        </FloatingPanel>

        <FloatingPanel
          id="snap-panel-c"
          containerId="floating-panel-snap-host"
          title="Panel C"
          subtitle="Resize to test snapping"
          open={openC}
          onOpenChange={setOpenC}
          defaultPosition={{ x: 190, y: 370 }}
          defaultSize={{ width: 340, height: 220 }}
          persist={false}
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Resize handles also use magnetic snap.</p>
        </FloatingPanel>
      </div>
    </PanelStackProvider>
  );
}
