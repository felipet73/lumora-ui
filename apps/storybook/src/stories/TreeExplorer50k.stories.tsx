import { useMemo, useState } from 'react';
import { TreeExplorer } from '@lumora/ui-react';
import { makeTreeDataset } from './treeExplorerData';

export function TreeExplorer50kStory() {
  const dataset = useMemo(() => makeTreeDataset(50000), []);
  const scenes = useMemo(
    () => dataset.rootIds.slice(0, 8).map((id) => dataset.nodesById[id]?.name ?? id),
    [dataset.nodesById, dataset.rootIds]
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>(dataset.expandedIds);
  const [scene, setScene] = useState(scenes[0] ?? 'Main Scene');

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
        scenes={scenes}
        scene={scene}
        onSceneChange={setScene}
        renderRightSlot={(node) => (
          <span className="lu-tag" style={{ minHeight: '20px' }}>
            {node.type}
          </span>
        )}
      />
      <small style={{ color: 'var(--text2)' }}>
        Dataset: 50k nodes. Selection supports click, Ctrl/Cmd toggle, Shift range, double click expand/collapse and keyboard
        arrows.
      </small>
    </div>
  );
}
