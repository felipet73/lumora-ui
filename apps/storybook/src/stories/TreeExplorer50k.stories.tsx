import { useCallback, useMemo, useRef, useState } from 'react';
import { TreeExplorer, TypeIcon } from '@lumora/ui-react';
import { generateTreeData } from '@lumora/ui-react/devtools/mock-data';
import { EyeOffIcon, EyeOpenIcon, LinkIcon, LockIcon } from './treeExplorerIcons';

export function TreeExplorer50kStory() {
  const dataset = useMemo(() => generateTreeData(50000, 4, 777), []);
  const scenes = useMemo(
    () => dataset.rootIds.slice(0, 8).map((id) => dataset.nodesById[id]?.name ?? id),
    [dataset.nodesById, dataset.rootIds]
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>(dataset.rootIds.slice(0, 4));
  const [scene, setScene] = useState(scenes[0] ?? 'Main Scene');
  const [lastSelectedMeasure, setLastSelectedMeasure] = useState<number | null>(null);
  const [lastExpandedMeasure, setLastExpandedMeasure] = useState<number | null>(null);
  const selectionMarkRef = useRef(0);
  const expandedMarkRef = useRef(0);

  const handleSelectedChange = useCallback((ids: string[]) => {
    const mark = `tree-selected-${selectionMarkRef.current++}`;
    const end = `${mark}-end`;
    performance.mark(mark);
    setSelectedIds(ids);
    window.requestAnimationFrame(() => {
      performance.mark(end);
      performance.measure('tree-selected-commit', mark, end);
      const entries = performance.getEntriesByName('tree-selected-commit');
      const last = entries[entries.length - 1];
      if (last) {
        setLastSelectedMeasure(last.duration);
      }
      performance.clearMarks(mark);
      performance.clearMarks(end);
      performance.clearMeasures('tree-selected-commit');
    });
  }, []);

  const handleExpandedChange = useCallback((ids: string[]) => {
    const mark = `tree-expanded-${expandedMarkRef.current++}`;
    const end = `${mark}-end`;
    performance.mark(mark);
    setExpandedIds(ids);
    window.requestAnimationFrame(() => {
      performance.mark(end);
      performance.measure('tree-expanded-commit', mark, end);
      const entries = performance.getEntriesByName('tree-expanded-commit');
      const last = entries[entries.length - 1];
      if (last) {
        setLastExpandedMeasure(last.duration);
      }
      performance.clearMarks(mark);
      performance.clearMarks(end);
      performance.clearMeasures('tree-expanded-commit');
    });
  }, []);

  return (
    <div className="story-stack">
      <TreeExplorer
        nodesById={dataset.nodesById}
        childrenById={dataset.childrenById}
        rootIds={dataset.rootIds}
        expandedIds={expandedIds}
        selectedIds={selectedIds}
        onExpandedChange={handleExpandedChange}
        onSelectedChange={handleSelectedChange}
        getIcon={(type) => <TypeIcon type={type} />}
        scenes={scenes}
        scene={scene}
        onSceneChange={setScene}
        getItemIcons={(node) => {
          const numeric = Number(node.id.replace('node-', ''));
          const eye = Number.isNaN(numeric) || numeric % 2 === 0 ? <EyeOpenIcon /> : <EyeOffIcon />;
          const lock = node.type === 'group' ? <LockIcon /> : null;
          const link = node.type === 'mesh' ? <LinkIcon /> : null;
          return [eye, lock, link].filter(Boolean);
        }}
        getItemOptions={() => [
          { id: 'rename', label: 'Rename' },
          { id: 'duplicate', label: 'Duplicate' },
          { id: 'delete', label: 'Delete' }
        ]}
        onItemOptionSelect={(node, optionId) => {
          console.log('item option', node.id, optionId);
        }}
        renderRightSlot={(node) => <span className="lu-tag">{node.type}</span>}
      />
      <small style={{ color: 'var(--text2)' }}>
        Dataset: 50k nodes. Selection supports click, Ctrl/Cmd toggle, Shift range, double click expand/collapse and keyboard
        arrows.
      </small>
      <small style={{ color: 'var(--text2)' }}>
        Perf marks: selected commit {lastSelectedMeasure ? `${lastSelectedMeasure.toFixed(2)}ms` : '-'} / expanded commit{' '}
        {lastExpandedMeasure ? `${lastExpandedMeasure.toFixed(2)}ms` : '-'}
      </small>
    </div>
  );
}
