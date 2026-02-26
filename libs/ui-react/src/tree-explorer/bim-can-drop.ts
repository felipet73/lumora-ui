import type { TreeDropPosition, TreeMovePayload, TreeNode } from '../tree-explorer';

type BimCanDropArgs = {
  nodesById: Record<string, TreeNode>;
  childrenById: Record<string, string[]>;
};

const VIRTUAL_VIEW_KINDS = new Set(['class', 'system', 'layer']);
const REAL_CONTAINER_KINDS = new Set(['scene', 'group', 'folder']);

function resolveRealId(node: Pick<TreeNode, 'id' | 'elementId'>) {
  return node.elementId ?? node.id;
}

function isDescendant(targetNodeId: string, sourceNodeId: string, childrenById: Record<string, string[]>) {
  const stack = [...(childrenById[sourceNodeId] ?? [])];
  while (stack.length > 0) {
    const current = stack.pop() as string;
    if (current === targetNodeId) {
      return true;
    }
    const children = childrenById[current] ?? [];
    for (let idx = 0; idx < children.length; idx += 1) {
      stack.push(children[idx]);
    }
  }
  return false;
}

function toLower(value?: string) {
  return (value ?? '').toLowerCase();
}

function getKind(node: TreeNode | undefined) {
  if (!node) {
    return 'unknown';
  }
  if (node.kind) {
    return toLower(node.kind);
  }
  // Legacy fallback for datasets that still carry `type`.
  const legacyType = toLower((node as TreeNode & { type?: string }).type);
  if (legacyType) {
    return legacyType;
  }
  return 'unknown';
}

type ResolvedDrag = {
  draggedNodeIds: string[];
  draggedRealIds: Set<string>;
};

function resolveDragged(
  draggedIds: string[],
  nodesById: Record<string, TreeNode>
): ResolvedDrag | null {
  const byRealId = new Map<string, string[]>();
  Object.keys(nodesById).forEach((nodeId) => {
    const node = nodesById[nodeId];
    const realId = resolveRealId(node);
    if (!byRealId.has(realId)) {
      byRealId.set(realId, []);
    }
    byRealId.get(realId)?.push(nodeId);
  });

  const draggedNodeIds: string[] = [];
  const draggedRealIds = new Set<string>();

  for (const draggedId of draggedIds) {
    if (nodesById[draggedId]) {
      draggedNodeIds.push(draggedId);
      draggedRealIds.add(resolveRealId(nodesById[draggedId]));
      continue;
    }

    const nodeIds = byRealId.get(draggedId);
    if (!nodeIds || nodeIds.length !== 1) {
      // Ambiguous or unknown mapping -> fail closed for safety.
      return null;
    }
    const mappedNodeId = nodeIds[0];
    draggedNodeIds.push(mappedNodeId);
    draggedRealIds.add(resolveRealId(nodesById[mappedNodeId]));
  }

  return { draggedNodeIds, draggedRealIds };
}

function isInsideAllowed(kind: string, position: TreeDropPosition) {
  if (position !== 'inside') {
    return true;
  }
  if (VIRTUAL_VIEW_KINDS.has(kind)) {
    return false;
  }
  if (kind === 'element') {
    return false;
  }
  return REAL_CONTAINER_KINDS.has(kind);
}

function isBeforeAfterSafe(
  position: TreeDropPosition,
  targetId: string,
  draggedNodeIds: string[],
  nodesById: Record<string, TreeNode>
) {
  if (position === 'inside') {
    return true;
  }
  const targetParentId = nodesById[targetId]?.parentId;
  if (!targetParentId) {
    return false;
  }
  const parentIds = new Set<string | undefined>();
  for (const nodeId of draggedNodeIds) {
    parentIds.add(nodesById[nodeId]?.parentId);
  }
  if (parentIds.size !== 1) {
    return false;
  }
  const draggedParent = Array.from(parentIds)[0];
  return draggedParent === targetParentId;
}

export function createBimCanDrop(args: BimCanDropArgs): (payload: TreeMovePayload) => boolean {
  return (payload: TreeMovePayload) => {
    const { nodesById, childrenById } = args;
    const { draggedIds, targetId, position } = payload;

    if (draggedIds.length === 0) {
      return false;
    }

    const targetNode = nodesById[targetId];
    if (!targetNode) {
      return false;
    }

    const resolved = resolveDragged(draggedIds, nodesById);
    if (!resolved) {
      return false;
    }

    const { draggedNodeIds, draggedRealIds } = resolved;
    const targetKind = getKind(targetNode);
    const targetRealId = resolveRealId(targetNode);

    if (!isInsideAllowed(targetKind, position)) {
      return false;
    }

    // Real-identity safety for virtual/multi-view nodes.
    if (draggedRealIds.has(targetRealId)) {
      return false;
    }

    for (const draggedNodeId of draggedNodeIds) {
      if (draggedNodeId === targetId) {
        return false;
      }
      if (isDescendant(targetId, draggedNodeId, childrenById)) {
        return false;
      }
    }

    if (!isBeforeAfterSafe(position, targetId, draggedNodeIds, nodesById)) {
      return false;
    }

    return true;
  };
}
