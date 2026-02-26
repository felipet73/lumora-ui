import { useEffect, useMemo, useRef, useState } from 'react';
import { TreeExplorer, TypeIcon, type TreeExplorerNode } from '@lumora/ui-react';
import { generateTreeData } from '@lumora/ui-react/devtools/mock-data';

type DatasetSize = 10000 | 50000;

function estimateVisibleCount(
  rootIds: string[],
  childrenById: Record<string, string[]>,
  expandedIds: string[]
) {
  const expandedSet = new Set(expandedIds);
  const stack: Array<{ id: string }> = rootIds.slice().reverse().map((id) => ({ id }));
  let count = 0;
  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      continue;
    }
    count += 1;
    if (!expandedSet.has(current.id)) {
      continue;
    }
    const children = childrenById[current.id] ?? [];
    for (let idx = children.length - 1; idx >= 0; idx -= 1) {
      stack.push({ id: children[idx] });
    }
  }
  return count;
}

function toLegacyNodes(nodesById: Record<string, TreeExplorerNode>) {
  const next: Record<string, TreeExplorerNode> = {};
  Object.values(nodesById).forEach((node) => {
    next[node.id] = {
      ...node,
      type: node.type ?? node.kind ?? 'unknown'
    };
  });
  return next;
}

export function TreeExplorerPerformanceStory() {
  const [datasetSize, setDatasetSize] = useState<DatasetSize>(10000);
  const dataset = useMemo(() => generateTreeData(datasetSize, 5, 909), [datasetSize]);
  const nodesById = useMemo(() => toLegacyNodes(dataset.nodesById), [dataset.nodesById]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>(dataset.rootIds.slice(0, 4));
  const [lastSelectedMeasure, setLastSelectedMeasure] = useState<number | null>(null);
  const [lastExpandedMeasure, setLastExpandedMeasure] = useState<number | null>(null);
  const selectionMarkRef = useRef(0);
  const expandedMarkRef = useRef(0);

  useEffect(() => {
    setSelectedIds([]);
    setExpandedIds(dataset.rootIds.slice(0, 4));
  }, [dataset.rootIds, datasetSize]);

  const visibleMetrics = useMemo(() => {
    const started = performance.now();
    const count = estimateVisibleCount(dataset.rootIds, dataset.childrenById, expandedIds);
    return {
      count,
      duration: performance.now() - started
    };
  }, [dataset.childrenById, dataset.rootIds, expandedIds]);

  const handleSelectedChange = (ids: string[]) => {
    const mark = `perf-selected-${selectionMarkRef.current++}`;
    const end = `${mark}-end`;
    performance.mark(mark);
    setSelectedIds(ids);
    requestAnimationFrame(() => {
      performance.mark(end);
      performance.measure('perf-selected-commit', mark, end);
      const entries = performance.getEntriesByName('perf-selected-commit');
      const last = entries[entries.length - 1];
      if (last) {
        setLastSelectedMeasure(last.duration);
      }
      performance.clearMarks(mark);
      performance.clearMarks(end);
      performance.clearMeasures('perf-selected-commit');
    });
  };

  const handleExpandedChange = (ids: string[]) => {
    const mark = `perf-expanded-${expandedMarkRef.current++}`;
    const end = `${mark}-end`;
    performance.mark(mark);
    setExpandedIds(ids);
    requestAnimationFrame(() => {
      performance.mark(end);
      performance.measure('perf-expanded-commit', mark, end);
      const entries = performance.getEntriesByName('perf-expanded-commit');
      const last = entries[entries.length - 1];
      if (last) {
        setLastExpandedMeasure(last.duration);
      }
      performance.clearMarks(mark);
      performance.clearMarks(end);
      performance.clearMeasures('perf-expanded-commit');
    });
  };

  return (
    <div className="story-stack">
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          className={['lu-button-base', 'lu-focus', datasetSize === 10000 ? 'lu-button-accent' : ''].filter(Boolean).join(' ')}
          onClick={() => setDatasetSize(10000)}
        >
          10k nodes
        </button>
        <button
          type="button"
          className={['lu-button-base', 'lu-focus', datasetSize === 50000 ? 'lu-button-accent' : ''].filter(Boolean).join(' ')}
          onClick={() => setDatasetSize(50000)}
        >
          50k nodes
        </button>
      </div>

      <TreeExplorer
        nodesById={nodesById}
        childrenById={dataset.childrenById}
        rootIds={dataset.rootIds}
        expandedIds={expandedIds}
        selectedIds={selectedIds}
        onExpandedChange={handleExpandedChange}
        onSelectedChange={handleSelectedChange}
        getIcon={(type) => <TypeIcon type={type} />}
      />

      <small style={{ color: 'var(--text2)' }}>
        Nodes: {datasetSize.toLocaleString()} | Visible estimate: {visibleMetrics.count.toLocaleString()} | Visible calc:{' '}
        {visibleMetrics.duration.toFixed(2)}ms
      </small>
      <small style={{ color: 'var(--text2)' }}>
        Selection commit: {lastSelectedMeasure !== null ? `${lastSelectedMeasure.toFixed(2)}ms` : '-'} | Expand commit:{' '}
        {lastExpandedMeasure !== null ? `${lastExpandedMeasure.toFixed(2)}ms` : '-'}
      </small>
    </div>
  );
}
