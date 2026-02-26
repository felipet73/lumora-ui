import { FloatingPanel, PanelStackProvider, usePanelLayoutManager } from '@lumora/ui-react';
import { useMemo, useState } from 'react';

function LayoutControls() {
  const layout = usePanelLayoutManager();
  const [presetName, setPresetName] = useState('BIM Workspace');
  const presets = useMemo(() => layout.listPresets?.() ?? [], [layout]);

  return (
    <div style={{ display: 'grid', gap: 8, marginBottom: 10 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          className="lu-input lu-focus"
          style={{ minWidth: 220, minHeight: 34 }}
          value={presetName}
          onChange={(event) => setPresetName(event.target.value)}
          placeholder="Preset name"
        />
        <button className="lu-glass-chip lu-focus" style={{ minHeight: 34, paddingInline: 12 }} onClick={() => layout.savePreset?.(presetName)}>
          Save preset
        </button>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {presets.length ? (
          presets.map((name) => (
            <div key={name} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <button
                className="lu-glass-chip lu-focus"
                style={{ minHeight: 32, paddingInline: 10 }}
                onClick={() => layout.loadPreset?.(name)}
              >
                Load {name}
              </button>
              <button
                className="lu-glass-chip lu-focus"
                style={{ minHeight: 32, paddingInline: 10 }}
                onClick={() => layout.deletePreset?.(name)}
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <span style={{ color: 'var(--text2)', fontSize: '0.78rem' }}>No presets yet.</span>
        )}
      </div>
    </div>
  );
}

export function PanelsLayoutManagerStory() {
  const [openA, setOpenA] = useState(true);
  const [openB, setOpenB] = useState(true);
  const [openC, setOpenC] = useState(true);

  return (
    <PanelStackProvider>
      <LayoutControls />
      <div id="floating-panel-layout-host" style={{ minHeight: 640, position: 'relative' }}>
        <FloatingPanel
          id="layout-panel-properties"
          containerId="floating-panel-layout-host"
          title="Properties"
          subtitle="Inspector"
          open={openA}
          onOpenChange={setOpenA}
          defaultPosition={{ x: 30, y: 94 }}
          defaultSize={{ width: 340, height: 260 }}
          persist
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Material / constraints / metadata</p>
        </FloatingPanel>

        <FloatingPanel
          id="layout-panel-layers"
          containerId="floating-panel-layout-host"
          title="Layers"
          subtitle="Visibility"
          open={openB}
          onOpenChange={setOpenB}
          defaultPosition={{ x: 410, y: 120 }}
          defaultSize={{ width: 320, height: 240 }}
          persist
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Layer A, Layer B, Layer C</p>
        </FloatingPanel>

        <FloatingPanel
          id="layout-panel-ifc"
          containerId="floating-panel-layout-host"
          title="IFC Explorer"
          subtitle="Dock me and save preset"
          open={openC}
          onOpenChange={setOpenC}
          defaultPosition={{ x: 220, y: 390 }}
          defaultSize={{ width: 360, height: 230 }}
          persist
        >
          <p style={{ margin: 0, color: 'var(--text2)' }}>Try dock + resize + collapse before saving.</p>
        </FloatingPanel>
      </div>
    </PanelStackProvider>
  );
}
