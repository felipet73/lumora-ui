import { useEffect, useMemo, useState } from 'react';
import { TreeExplorer, TypeIcon } from '@lumora/ui-react';
import { makeTreeDataset } from './treeExplorerData';
import { EyeOffIcon, EyeOpenIcon, LinkIcon, LockIcon } from './treeExplorerIcons';

export function TreeExplorerSmallStory() {
  const dataset = useMemo(() => makeTreeDataset(220), []);
  const scenes = useMemo(
    () => dataset.rootIds.slice(0, 4).map((id) => dataset.nodesById[id]?.name ?? id),
    [dataset.nodesById, dataset.rootIds]
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>(dataset.expandedIds);
  const [scene, setScene] = useState(scenes[0] ?? 'Main Scene');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <TreeExplorer
      nodesById={dataset.nodesById}
      childrenById={dataset.childrenById}
      rootIds={dataset.rootIds}
      expandedIds={expandedIds}
      selectedIds={selectedIds}
      onExpandedChange={setExpandedIds}
      onSelectedChange={setSelectedIds}
      getIcon={(type) => <TypeIcon type={type} />}
      scenes={scenes}
      scene={scene}
      onSceneChange={setScene}
      isLoading={loading}
      loadingLabel="Loading small scene..."
      getItemIcons={(node) => {
        const numeric = Number(node.id.replace('node-', ''));
        const eye = Number.isNaN(numeric) || numeric % 2 === 0 ? <EyeOpenIcon /> : <EyeOffIcon />;
        if (node.type === 'mesh') return [eye, <LockIcon />, <LinkIcon />];
        if (node.type === 'group') return [eye, <LockIcon />];
        return [eye];
      }}
      getItemOptions={() => [
        { id: 'rename', label: 'Rename' },
        { id: 'duplicate', label: 'Duplicate' },
        { id: 'delete', label: 'Delete' }
      ]}
      renderRightSlot={(node) => <span className="lu-tag">{node.type}</span>}
    />
  );
}
