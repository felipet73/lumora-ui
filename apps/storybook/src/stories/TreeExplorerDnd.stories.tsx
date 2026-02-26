import { useMemo, useState } from 'react';
import {
  Panel,
  TreeExplorer,
  TypeIcon,
  createBimCanDrop,
  type TreeExplorerNode,
  type TreeMovePayload,
  type TreeNode
} from '@lumora/ui-react';
import { makeTreeDataset, moveNodes } from './treeExplorerData';

type DatasetSize = 'small' | 'large';

type DebugState = {
  hoverTarget: { targetId: string; position: TreeMovePayload['position'] } | null;
  allowed: boolean | null;
  payload: TreeMovePayload | null;
  emitted: TreeMovePayload | null;
  draggedIds: string[];
};

function inferKind(node?: TreeExplorerNode) {
  if (!node) {
    return 'unknown';
  }
  if (node.kind) {
    return node.kind;
  }
  const type = (node.type ?? '').toLowerCase();
  if (type === 'scene' || type === 'group' || type === 'folder') {
    return type;
  }
  return 'element';
}

function createDataset(size: DatasetSize) {
  const dataset = makeTreeDataset(size === 'small' ? 180 : 10000);
  const rootAnchor = dataset.rootIds[0];
  if (!rootAnchor) {
    return dataset;
  }

  const virtualRootId = 'virtual:views';
  const classId = 'virtual:class';
  const systemId = 'virtual:system';
  const layerId = 'virtual:layer';

  dataset.nodesById[virtualRootId] = {
    id: virtualRootId,
    name: 'Virtual Views',
    kind: 'folder',
    parentId: rootAnchor
  };
  dataset.nodesById[classId] = {
    id: classId,
    name: 'By Class',
    kind: 'class',
    parentId: virtualRootId
  };
  dataset.nodesById[systemId] = {
    id: systemId,
    name: 'By System',
    kind: 'system',
    parentId: virtualRootId
  };
  dataset.nodesById[layerId] = {
    id: layerId,
    name: 'By Layer',
    kind: 'layer',
    parentId: virtualRootId
  };

  dataset.childrenById[virtualRootId] = [classId, systemId, layerId];
  dataset.childrenById[classId] = [];
  dataset.childrenById[systemId] = [];
  dataset.childrenById[layerId] = [];
  dataset.childrenById[rootAnchor] = [virtualRootId, ...(dataset.childrenById[rootAnchor] ?? [])];
  dataset.expandedIds = Array.from(new Set([...dataset.expandedIds, rootAnchor, virtualRootId]));
  return dataset;
}

export function TreeExplorerDndProBimStory() {
  const [datasetSize, setDatasetSize] = useState<DatasetSize>('small');
  const seed = useMemo(() => createDataset(datasetSize), [datasetSize]);

  const [nodesById, setNodesById] = useState(seed.nodesById);
  const [childrenById, setChildrenById] = useState(seed.childrenById);
  const [rootIds, setRootIds] = useState(seed.rootIds);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState(seed.expandedIds);
  const [debugState, setDebugState] = useState<DebugState>({
    hoverTarget: null,
    allowed: null,
    payload: null,
    emitted: null,
    draggedIds: []
  });

  const resetDataset = (nextSize: DatasetSize) => {
    const next = createDataset(nextSize);
    setDatasetSize(nextSize);
    setNodesById(next.nodesById);
    setChildrenById(next.childrenById);
    setRootIds(next.rootIds);
    setSelectedIds([]);
    setExpandedIds(next.expandedIds);
    setDebugState({ hoverTarget: null, allowed: null, payload: null, emitted: null, draggedIds: [] });
  };

  const nodesByIdForBimRules = useMemo(() => {
    const out: Record<string, TreeNode> = {};
    Object.keys(nodesById).forEach((id) => {
      const node = nodesById[id];
      out[id] = {
        id: node.id,
        elementId: node.elementId,
        name: node.name,
        kind: inferKind(node),
        parentId: node.parentId,
        bim: node.bim
      };
    });
    return out;
  }, [nodesById]);

  const evaluateCanDrop = useMemo(
    () =>
      createBimCanDrop({
        nodesById: nodesByIdForBimRules,
        childrenById
      }),
    [childrenById, nodesByIdForBimRules]
  );

  return (
    <div className="story-stack">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          className={[ 'lu-button-base', 'lu-focus', datasetSize === 'small' ? 'lu-button-accent' : '' ].join(' ')}
          onClick={() => resetDataset('small')}
        >
          Small dataset
        </button>
        <button
          type="button"
          className={[ 'lu-button-base', 'lu-focus', datasetSize === 'large' ? 'lu-button-accent' : '' ].join(' ')}
          onClick={() => resetDataset('large')}
        >
          10k dataset
        </button>
      </div>

      <TreeExplorer
        nodesById={nodesById}
        childrenById={childrenById}
        rootIds={rootIds}
        expandedIds={expandedIds}
        selectedIds={selectedIds}
        onExpandedChange={setExpandedIds}
        onSelectedChange={setSelectedIds}
        getIcon={(type) => <TypeIcon type={type} />}
        canDrop={(payload) => {
          const allowed = evaluateCanDrop(payload);
          setDebugState((prev) => {
            if (
              prev.allowed === allowed &&
              prev.payload?.targetId === payload.targetId &&
              prev.payload?.position === payload.position &&
              prev.payload?.draggedIds.join('|') === payload.draggedIds.join('|')
            ) {
              return prev;
            }
            return {
              ...prev,
              hoverTarget: { targetId: payload.targetId, position: payload.position },
              allowed,
              payload,
              draggedIds: payload.draggedIds
            };
          });
          return allowed;
        }}
        onMove={(payload) => {
          setDebugState((prev) => ({ ...prev, emitted: payload }));
          const moved = moveNodes(nodesById, childrenById, [...rootIds], payload.draggedIds, payload.targetId, payload.position);
          setNodesById(moved.nodesById);
          setChildrenById(moved.childrenById);
          setRootIds(moved.rootIds);
        }}
        renderRightSlot={(node) => <span className="lu-tag">{node.kind ?? node.type ?? 'node'}</span>}
      />

      <Panel title="DnD-ProBIM Debug">
        <div style={{ display: 'grid', gap: 8 }}>
          <div>
            <strong>HoverTarget:</strong>{' '}
            <code>
              {debugState.hoverTarget ? `${debugState.hoverTarget.targetId} (${debugState.hoverTarget.position})` : 'none'}
            </code>
          </div>
          <div>
            <strong>Status:</strong>{' '}
            <span className={debugState.allowed === false ? 'lu-danger-text' : ''}>
              {debugState.allowed === null ? 'idle' : debugState.allowed ? 'allowed' : 'forbidden'}
            </span>
          </div>
          <div>
            <strong>Hover payload:</strong>
            <pre style={{ margin: 0, color: 'var(--text2)' }}>{JSON.stringify(debugState.payload, null, 2)}</pre>
          </div>
          <div>
            <strong>draggedIds:</strong>
            <pre style={{ margin: 0, color: 'var(--text2)' }}>{JSON.stringify(debugState.draggedIds, null, 2)}</pre>
          </div>
          <div>
            <strong>onMove emitted:</strong>
            <pre style={{ margin: 0, color: 'var(--text2)' }}>{JSON.stringify(debugState.emitted, null, 2)}</pre>
          </div>
        </div>
      </Panel>
    </div>
  );
}
