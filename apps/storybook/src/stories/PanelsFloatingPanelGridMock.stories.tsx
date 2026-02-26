import { FloatingPanel } from '@lumora/ui-react';
import { useMemo, useState } from 'react';

type GridRow = { id: number; element: string; type: string; status: string };

export function PanelsFloatingPanelGridMockStory() {
  const [open, setOpen] = useState(true);
  const rows = useMemo<GridRow[]>(
    () =>
      Array.from({ length: 8 }, (_, index) => ({
        id: index + 1,
        element: `Element ${index + 1}`,
        type: index % 2 === 0 ? 'IfcWall' : 'IfcDoor',
        status: index % 3 === 0 ? 'Review' : 'Ready'
      })),
    []
  );

  return (
    <div id="floating-panel-grid-host" style={{ minHeight: 620, position: 'relative' }}>
      <FloatingPanel
        id="floating-panel-grid"
        title="Grid Placeholder"
        subtitle="Use this area for Syncfusion Grid"
        containerId="floating-panel-grid-host"
        open={open}
        onOpenChange={setOpen}
        width={500}
        height={420}
        defaultPosition={{ x: 52, y: 110 }}
      >
        <div className="lu-panel" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>ID</th>
                <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>Element</th>
                <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>Type</th>
                <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>{row.id}</td>
                  <td style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>{row.element}</td>
                  <td style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>{row.type}</td>
                  <td style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FloatingPanel>
    </div>
  );
}
