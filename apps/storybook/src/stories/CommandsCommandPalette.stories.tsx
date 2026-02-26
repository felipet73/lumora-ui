import { CommandPalette, FloatingPanel, PanelStackProvider, type Command, type PanelDock } from '@lumora/ui-react';
import { useMemo, useState } from 'react';

const GROUPS = ['Panels', 'Navigation', 'Workspace', 'Tools', 'Views'];

export function CommandsCommandPaletteStory() {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState('None');
  const [workspace, setWorkspace] = useState('Default');
  const [dock, setDock] = useState<PanelDock>('free');
  const [propertiesOpen, setPropertiesOpen] = useState(true);
  const [layersOpen, setLayersOpen] = useState(false);
  const [ifcOpen, setIfcOpen] = useState(false);

  const commands = useMemo<Command[]>(() => {
    const base: Command[] = [
      {
        id: 'open-properties',
        title: 'Open Panels: Properties',
        subtitle: 'Show properties panel',
        keywords: ['panel', 'properties'],
        group: 'Panels',
        run: () => {
          setPropertiesOpen(true);
          setLastAction('Opened Properties panel');
        }
      },
      {
        id: 'open-layers',
        title: 'Open Panels: Layers',
        subtitle: 'Show layers panel',
        keywords: ['panel', 'layers'],
        group: 'Panels',
        run: () => {
          setLayersOpen(true);
          setLastAction('Opened Layers panel');
        }
      },
      {
        id: 'open-ifc',
        title: 'Open Panels: IFC Explorer',
        subtitle: 'Show IFC panel',
        keywords: ['panel', 'ifc', 'explorer'],
        group: 'Panels',
        run: () => {
          setIfcOpen(true);
          setLastAction('Opened IFC Explorer panel');
        }
      },
      {
        id: 'dock-left',
        title: 'Toggle Dock Left',
        subtitle: 'Dock properties panel to the left',
        keywords: ['dock', 'left'],
        group: 'Views',
        run: () => {
          setDock((prev) => (prev === 'left' ? 'free' : 'left'));
          setLastAction('Toggled dock left');
        }
      },
      {
        id: 'dock-right',
        title: 'Toggle Dock Right',
        subtitle: 'Dock properties panel to the right',
        keywords: ['dock', 'right'],
        group: 'Views',
        run: () => {
          setDock((prev) => (prev === 'right' ? 'free' : 'right'));
          setLastAction('Toggled dock right');
        }
      },
      {
        id: 'workspace-review',
        title: 'Load Workspace preset: Review',
        subtitle: 'Switch workspace profile',
        keywords: ['workspace', 'preset', 'review'],
        group: 'Workspace',
        run: () => {
          setWorkspace('Review');
          setLastAction('Loaded workspace preset: Review');
        }
      }
    ];

    const filler = Array.from({ length: 24 }, (_, index) => {
      const n = index + 7;
      const group = GROUPS[index % GROUPS.length];
      return {
        id: `cmd-${n}`,
        title: `${group} Command ${n}`,
        subtitle: `Execute ${group.toLowerCase()} action ${n}`,
        keywords: [group.toLowerCase(), `action-${n}`, `cmd-${n}`],
        group,
        run: () => {
          setLastAction(`Executed: ${group} Command ${n}`);
        }
      } satisfies Command;
    });

    return [...base, ...filler];
  }, []);

  return (
    <PanelStackProvider>
      <section className="story-stack">
        <div className="lu-card" style={{ padding: 12, display: 'grid', gap: 8 }}>
          <p style={{ margin: 0, color: 'var(--text2)' }}>
            Press <strong>Ctrl+K</strong> / <strong>⌘K</strong> to open command palette.
          </p>
          <button type="button" className="lu-button-base lu-focus" onClick={() => setOpen(true)}>
            Open Command Palette
          </button>
          <p style={{ margin: 0, color: 'var(--text2)' }}>Workspace: {workspace}</p>
          <p style={{ margin: 0, color: 'var(--text2)' }}>{lastAction}</p>
        </div>

        <div id="command-palette-panel-host" className="lu-card" style={{ position: 'relative', minHeight: 520, overflow: 'hidden' }}>
          <FloatingPanel
            id="cmd-panel-properties"
            title="Properties"
            subtitle={`Dock: ${dock}`}
            containerId="command-palette-panel-host"
            open={propertiesOpen}
            onOpenChange={setPropertiesOpen}
            defaultPosition={{ x: 24, y: 84 }}
            defaultSize={{ width: 300, height: 220 }}
            dock={dock}
            onDockChange={setDock}
            persist={false}
          >
            <p style={{ margin: 0, color: 'var(--text2)' }}>Controlled by command palette actions.</p>
          </FloatingPanel>
          <FloatingPanel
            id="cmd-panel-layers"
            title="Layers"
            containerId="command-palette-panel-host"
            open={layersOpen}
            onOpenChange={setLayersOpen}
            defaultPosition={{ x: 356, y: 112 }}
            defaultSize={{ width: 280, height: 200 }}
            persist={false}
          >
            <p style={{ margin: 0, color: 'var(--text2)' }}>Layers panel demo.</p>
          </FloatingPanel>
          <FloatingPanel
            id="cmd-panel-ifc"
            title="IFC Explorer"
            containerId="command-palette-panel-host"
            open={ifcOpen}
            onOpenChange={setIfcOpen}
            defaultPosition={{ x: 220, y: 286 }}
            defaultSize={{ width: 320, height: 200 }}
            persist={false}
          >
            <p style={{ margin: 0, color: 'var(--text2)' }}>IFC explorer panel demo.</p>
          </FloatingPanel>
        </div>

        <CommandPalette commands={commands} open={open} onOpenChange={setOpen} placeholder="Search actions, panels, workspaces..." />
      </section>
    </PanelStackProvider>
  );
}
