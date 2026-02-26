import type { TreeExplorerNode } from '@lumora/ui-react';

export type TreeDataset = {
  nodesById: Record<string, TreeExplorerNode>;
  childrenById: Record<string, string[]>;
  rootIds: string[];
  expandedIds: string[];
};

const TYPE_ROTATION = ['group', 'mesh', 'light', 'camera', 'material', 'texture'];

export function makeTreeDataset(totalNodes: number): TreeDataset {
  const nodesById: Record<string, TreeExplorerNode> = {};
  const childrenById: Record<string, string[]> = {};
  const rootIds: string[] = [];
  const parentQueue: string[] = [];
  let created = 0;

  while (created < totalNodes) {
    const id = `node-${created}`;
    const type = created < 8 ? 'scene' : TYPE_ROTATION[created % TYPE_ROTATION.length];
    const parentId = created < 8 ? undefined : parentQueue[created % parentQueue.length];
    const node: TreeExplorerNode = {
      id,
      name: `${type.toUpperCase()} ${created}`,
      type,
      parentId
    };

    nodesById[id] = node;
    childrenById[id] = [];

    if (!parentId) {
      rootIds.push(id);
    } else {
      childrenById[parentId] ??= [];
      childrenById[parentId].push(id);
    }

    // Keep adding branching nodes so the tree remains navigable with depth variation.
    if (type === 'scene' || type === 'group' || created % 3 === 0) {
      parentQueue.push(id);
    }
    created += 1;
  }

  return {
    nodesById,
    childrenById,
    rootIds,
    expandedIds: rootIds.slice(0, Math.min(4, rootIds.length))
  };
}

export function moveNodes(
  nodesById: Record<string, TreeExplorerNode>,
  childrenById: Record<string, string[]>,
  rootIds: string[],
  sourceIds: string[],
  targetId: string,
  position: 'inside' | 'before' | 'after' = 'inside'
) {
  const nextNodesById: Record<string, TreeExplorerNode> = {};
  for (const [id, node] of Object.entries(nodesById)) {
    nextNodesById[id] = { ...node };
  }
  const nextChildrenById: Record<string, string[]> = {};
  for (const [id, children] of Object.entries(childrenById)) {
    nextChildrenById[id] = [...children];
  }
  const moving = new Set(sourceIds);

  for (const sourceId of sourceIds) {
    const currentParentId = nextNodesById[sourceId]?.parentId;
    if (!currentParentId) {
      const rootIndex = rootIds.indexOf(sourceId);
      if (rootIndex >= 0) {
        rootIds.splice(rootIndex, 1);
      }
    } else {
      nextChildrenById[currentParentId] = (nextChildrenById[currentParentId] ?? []).filter((id) => id !== sourceId);
    }
  }

  const filteredSources = sourceIds.filter((sourceId) => sourceId !== targetId && !isAncestor(sourceId, targetId, nodesById));
  if (filteredSources.length === 0) {
    return {
      nodesById,
      childrenById,
      rootIds
    };
  }

  if (position === 'inside') {
    nextChildrenById[targetId] ??= [];
    for (const sourceId of filteredSources) {
      if (moving.has(sourceId)) {
        nextNodesById[sourceId] = { ...nextNodesById[sourceId], parentId: targetId };
        nextChildrenById[targetId].push(sourceId);
      }
    }
  } else {
    const targetParentId = nextNodesById[targetId]?.parentId;
    const siblingList = targetParentId ? (nextChildrenById[targetParentId] ??= []) : rootIds;
    const targetIndex = siblingList.indexOf(targetId);
    const insertIndex = targetIndex < 0 ? siblingList.length : position === 'before' ? targetIndex : targetIndex + 1;

    for (const sourceId of filteredSources) {
      if (!moving.has(sourceId)) {
        continue;
      }
      nextNodesById[sourceId] = { ...nextNodesById[sourceId], parentId: targetParentId };
    }
    siblingList.splice(insertIndex, 0, ...filteredSources);
  }

  return {
    nodesById: nextNodesById,
    childrenById: nextChildrenById,
    rootIds
  };
}

function isAncestor(sourceId: string, targetId: string, nodesById: Record<string, TreeExplorerNode>) {
  let cursor = nodesById[targetId];
  while (cursor?.parentId) {
    if (cursor.parentId === sourceId) {
      return true;
    }
    cursor = nodesById[cursor.parentId];
  }
  return false;
}
