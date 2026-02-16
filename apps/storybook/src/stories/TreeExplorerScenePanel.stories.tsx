import { useMemo, useState } from 'react';
import { Panel, SidebarShell, TreeExplorer } from '@lumora/ui-react';
import { makeTreeDataset } from './treeExplorerData';

export function TreeExplorerScenePanelStory() {
  const dataset = useMemo(() => makeTreeDataset(1200), []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>(dataset.expandedIds.slice(0, 380));
  const [scene, setScene] = useState('Scenes');

  return (
    <SidebarShell
      sidebar={
        <TreeExplorer
          nodesById={dataset.nodesById}
          childrenById={dataset.childrenById}
          rootIds={dataset.rootIds}
          expandedIds={expandedIds}
          selectedIds={selectedIds}
          onExpandedChange={setExpandedIds}
          onSelectedChange={setSelectedIds}
          scenes={['Scenes', 'Props', 'Animations']}
          scene={scene}
          onSceneChange={setScene}
          className="lu-tree-scene-panel"
          renderRightSlot={(node) => {
            const count = dataset.childrenById[node.id]?.length ?? 0;
            if (count === 0) {
              return null;
            }
            return <span className="lu-tag">{count}</span>;
          }}
        />
      }
    >
      <Panel title="Inspector">
        {selectedIds.length === 0 ? (
          <p style={{ margin: 0 }}>Select a node in the explorer.</p>
        ) : (
          <div className="story-stack">
            <p style={{ margin: 0 }}>Selected IDs: {selectedIds.length}</p>
            <code>{selectedIds.slice(0, 4).join(', ')}</code>
          </div>
        )}
      </Panel>
    </SidebarShell>
  );
}
