import { useMemo, useState } from 'react';
import { Panel, SidebarShell, TreeExplorer, TypeIcon } from '@lumora/ui-react';
import { makeTreeDataset, moveNodes } from './treeExplorerData';
import { EyeOffIcon, EyeOpenIcon, LinkIcon, LockIcon } from './treeExplorerIcons';

export function TreeExplorerScenePanelStory() {
  const dataset = useMemo(() => makeTreeDataset(1200), []);
  const [nodesById, setNodesById] = useState(dataset.nodesById);
  const [childrenById, setChildrenById] = useState(dataset.childrenById);
  const [rootIds, setRootIds] = useState(dataset.rootIds);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>(dataset.expandedIds);
  const [scene, setScene] = useState('Scenes');

  return (
    <SidebarShell
      sidebar={
        <TreeExplorer
          nodesById={nodesById}
          childrenById={childrenById}
          rootIds={rootIds}
          expandedIds={expandedIds}
          selectedIds={selectedIds}
          onExpandedChange={setExpandedIds}
          onSelectedChange={setSelectedIds}
          getIcon={(type) => <TypeIcon type={type} />}
          scenes={['Scenes', 'Props', 'Animations']}
          scene={scene}
          onSceneChange={setScene}
          className="lu-tree-scene-panel"
          getItemIcons={(node) => {
            const numeric = Number(node.id.replace('node-', ''));
            const eye = Number.isNaN(numeric) || numeric % 2 === 0 ? <EyeOpenIcon /> : <EyeOffIcon />;
            if (node.type === 'mesh') return [eye, <LockIcon />, <LinkIcon />];
            if (node.type === 'group') return [eye, <LockIcon />];
            if (node.type === 'light') return [eye, <LinkIcon />];
            return [eye];
          }}
          getItemOptions={() => [
            { id: 'rename', label: 'Rename' },
            { id: 'duplicate', label: 'Duplicate' },
            { id: 'delete', label: 'Delete' }
          ]}
          onItemOptionSelect={(node, optionId) => {
            // Placeholder action hook for story interaction.
            console.log('item option', node.id, optionId);
          }}
          canDrop={({ draggedIds, targetId }) => !draggedIds.includes(targetId)}
          onMove={({ draggedIds, targetId, position }) => {
            const moved = moveNodes(nodesById, childrenById, [...rootIds], draggedIds, targetId, position);
            setNodesById(moved.nodesById);
            setChildrenById(moved.childrenById);
            setRootIds(moved.rootIds);
            setExpandedIds((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
          }}
          renderRightSlot={(node) => {
            const count = childrenById[node.id]?.length ?? 0;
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
