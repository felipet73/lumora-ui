import { useMemo, useState } from 'react';
import {
  Panel,
  TreeExplorer,
  TypeIcon,
  type TreeCreateGroupPayload,
  type TreeMoveToGroupPayload,
  type TreeVisibilityPayload
} from '@lumora/ui-react';
import { makeTreeDataset } from './treeExplorerData';

type ActionEvent =
  | { type: 'create-group'; payload: TreeCreateGroupPayload }
  | { type: 'move-to-group'; payload: TreeMoveToGroupPayload }
  | { type: 'visibility'; payload: TreeVisibilityPayload };

export function TreeExplorerQuickActionsStory() {
  const dataset = useMemo(() => makeTreeDataset(120), []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState(dataset.expandedIds);
  const [events, setEvents] = useState<ActionEvent[]>([]);

  const availableGroups = [
    { id: 'grp-a', name: 'Architecture' },
    { id: 'grp-b', name: 'Structure' },
    { id: 'grp-c', name: 'MEP' }
  ];

  return (
    <div className="story-stack">
      <TreeExplorer
        nodesById={dataset.nodesById}
        childrenById={dataset.childrenById}
        rootIds={dataset.rootIds}
        expandedIds={expandedIds}
        selectedIds={selectedIds}
        onExpandedChange={setExpandedIds}
        onSelectedChange={setSelectedIds}
        getIcon={(type) => <TypeIcon type={type} />}
        availableGroups={availableGroups}
        onCreateGroup={(payload) =>
          setEvents((prev) => [{ type: 'create-group', payload }, ...prev].slice(0, 8))
        }
        onMoveToGroup={(payload) =>
          setEvents((prev) => [{ type: 'move-to-group', payload }, ...prev].slice(0, 8))
        }
        onVisibilityChange={(payload) =>
          setEvents((prev) => [{ type: 'visibility', payload }, ...prev].slice(0, 8))
        }
        renderRightSlot={(node) => <span className="lu-tag">{node.kind ?? node.type ?? 'node'}</span>}
      />

      <Panel title="QuickActions Debug">
        <div style={{ display: 'grid', gap: 8 }}>
          <div>
            <strong>Selected IDs:</strong>
            <pre style={{ margin: 0, color: 'var(--text2)' }}>{JSON.stringify(selectedIds, null, 2)}</pre>
          </div>
          <div>
            <strong>Events:</strong>
            <pre style={{ margin: 0, color: 'var(--text2)' }}>{JSON.stringify(events, null, 2)}</pre>
          </div>
        </div>
      </Panel>
    </div>
  );
}
