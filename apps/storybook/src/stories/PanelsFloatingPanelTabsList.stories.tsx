import { FloatingPanel, Tabs } from '@lumora/ui-react';
import { useState } from 'react';

export function PanelsFloatingPanelTabsListStory() {
  const [open, setOpen] = useState(true);

  return (
    <div id="floating-panel-tabs-host" style={{ minHeight: 620, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-tabs"
        title="Object Inspector"
        subtitle="Properties / Constraints"
        containerId="floating-panel-tabs-host"
        open={open}
        onOpenChange={setOpen}
        defaultPosition={{ x: 64, y: 90 }}
        rightHeaderSlot={<span className="lu-tag">Live</span>}
      >
        <Tabs
          items={[
            {
              id: 'properties',
              label: 'Properties',
              content: (
                <div style={{ display: 'grid', gap: 8 }}>
                  <div className="lu-card" style={{ padding: 10 }}>
                    <strong>Identity</strong>
                    <p style={{ margin: '6px 0 0', color: 'var(--text2)' }}>IfcWall / GUID 2NVL2m1z95eRDaQ8Yx1d4f</p>
                  </div>
                  <div className="lu-card" style={{ padding: 10 }}>
                    <strong>Material</strong>
                    <p style={{ margin: '6px 0 0', color: 'var(--text2)' }}>Concrete C30/37</p>
                  </div>
                </div>
              )
            },
            {
              id: 'lists',
              label: 'Lists',
              content: (
                <ul style={{ margin: 0, paddingInlineStart: 18, display: 'grid', gap: 6 }}>
                  <li>Rule QA-001: Passed</li>
                  <li>Rule QA-014: Pending</li>
                  <li>Rule QA-022: Failed</li>
                </ul>
              )
            }
          ]}
        />
      </FloatingPanel>
    </div>
  );
}
