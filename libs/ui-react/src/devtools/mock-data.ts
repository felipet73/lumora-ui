/**
 * Simple seeded random generator (deterministic).
 */
export function createSeededRandom(seed = 123456) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/**
 * GRID DATASET
 */
export interface GridRow {
  id: string;
  name: string;
  category: string;
  status: 'Active' | 'Pending' | 'Archived';
  amount: number;
  createdAt: string;
}

export function generateGridData(count = 1000, seed = 123) {
  const rand = createSeededRandom(seed);
  const statuses: GridRow['status'][] = ['Active', 'Pending', 'Archived'];
  const categories = ['Education', 'Health', 'Infrastructure', 'Research'];
  const now = Date.now();
  const yearMs = 1000 * 60 * 60 * 24 * 365;

  const data: GridRow[] = [];
  for (let i = 0; i < count; i += 1) {
    data.push({
      id: `row-${i}`,
      name: `Lumora Item ${i}`,
      category: categories[Math.floor(rand() * categories.length)],
      status: statuses[Math.floor(rand() * statuses.length)],
      amount: Math.floor(rand() * 10000),
      createdAt: new Date(now - rand() * yearMs).toISOString()
    });
  }

  return data;
}

/**
 * TREE DATASET
 */
export interface TreeNode {
  id: string;
  name: string;
  type: 'scene' | 'group' | 'mesh' | 'light';
  parentId?: string;
}

export interface TreeData {
  nodesById: Record<string, TreeNode>;
  childrenById: Record<string, string[]>;
  rootIds: string[];
}

type ParentCandidate = { id: string; depth: number };

export function generateTreeData(totalNodes = 10000, maxDepth = 4, seed = 321): TreeData {
  const rand = createSeededRandom(seed);
  const safeTotal = Math.max(totalNodes, 1);
  const safeMaxDepth = Math.max(maxDepth, 1);
  const types: Array<TreeNode['type']> = ['group', 'mesh', 'light'];

  const nodesById: Record<string, TreeNode> = {};
  const childrenById: Record<string, string[]> = {};
  const rootIds: string[] = [];
  const candidates: ParentCandidate[] = [];

  const addNode = (node: TreeNode, depth: number) => {
    nodesById[node.id] = node;
    childrenById[node.id] = [];

    if (node.parentId) {
      childrenById[node.parentId].push(node.id);
    } else {
      rootIds.push(node.id);
    }

    if (depth < safeMaxDepth) {
      candidates.push({ id: node.id, depth });
    }
  };

  addNode(
    {
      id: 'scene-0',
      name: 'Main Scene',
      type: 'scene'
    },
    0
  );

  for (let i = 1; i < safeTotal; i += 1) {
    const parent = candidates[Math.floor(rand() * candidates.length)] ?? { id: 'scene-0', depth: 0 };
    const depth = Math.min(parent.depth + 1, safeMaxDepth);
    const node: TreeNode = {
      id: `node-${i}`,
      name: `Object ${i}`,
      type: types[Math.floor(rand() * types.length)],
      parentId: parent.id
    };
    addNode(node, depth);
  }

  return { nodesById, childrenById, rootIds };
}
