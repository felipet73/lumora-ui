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
  const expandedIds: string[] = [];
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
      if (!expandedIds.includes(parentId)) {
        expandedIds.push(parentId);
      }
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
    expandedIds
  };
}
