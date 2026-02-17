import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode
} from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { IconButton } from './icon-button';
import { SearchInput } from './search-input';

const ROW_HEIGHT = 34;
const ROW_OVERSCAN = 12;

export type TreeExplorerNode = {
  id: string;
  name: string;
  type: string;
  parentId?: string;
};

export type TreeItemOption = {
  id: string;
  label: string;
};

export type TreeExplorerProps = {
  nodesById: Record<string, TreeExplorerNode>;
  childrenById: Record<string, string[]>;
  rootIds: string[];
  expandedIds?: string[];
  selectedIds?: string[];
  onExpandedChange?: (ids: string[]) => void;
  onSelectedChange?: (ids: string[]) => void;
  onRename?: (id: string, name: string) => void;
  onActivate?: (id: string) => void;
  onMoveNodes?: (sourceIds: string[], targetId: string) => void;
  getIcon?: (type: string) => ReactNode;
  renderIcon?: (node: TreeExplorerNode) => ReactNode;
  getItemIcons?: (node: TreeExplorerNode) => ReactNode[];
  getItemOptions?: (node: TreeExplorerNode) => TreeItemOption[];
  onItemOptionSelect?: (node: TreeExplorerNode, optionId: string) => void;
  renderRightSlot?: (node: TreeExplorerNode) => ReactNode;
  className?: string;
  style?: CSSProperties;
  scenes?: string[];
  scene?: string;
  onSceneChange?: (scene: string) => void;
  onCreateScene?: () => void;
};

type FlatNode = {
  id: string;
  depth: number;
};

type TreeRowProps = {
  id: string;
  depth: number;
  start: number;
  selected: boolean;
  expanded: boolean;
  queryActive: boolean;
  hasChildren: boolean;
  dragging: boolean;
  dropTarget: boolean;
  name: string;
  mainIcon: ReactNode;
  extraIcons: ReactNode[];
  options: TreeItemOption[];
  rightSlot?: ReactNode;
  onClick: (event: MouseEvent, id: string) => void;
  onDoubleClick: (id: string, hasChildren: boolean) => void;
  onToggle: (id: string, hasChildren: boolean) => void;
  onDragStart: (event: DragEvent, id: string) => void;
  onDragOver: (event: DragEvent, id: string) => void;
  onDrop: (event: DragEvent, id: string) => void;
  onDragEnd: () => void;
  onOptionSelect: (nodeId: string, optionId: string) => void;
  registerRowRef: (id: string, element: HTMLButtonElement | null) => void;
};

const ASSET_TYPES = new Set(['asset', 'material', 'texture', 'image', 'audio', 'video', 'font', 'file']);

const TreeRow = memo(function TreeRow({
  id,
  depth,
  start,
  selected,
  expanded,
  queryActive,
  hasChildren,
  dragging,
  dropTarget,
  name,
  mainIcon,
  extraIcons,
  options,
  rightSlot,
  onClick,
  onDoubleClick,
  onToggle,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onOptionSelect,
  registerRowRef
}: TreeRowProps) {
  return (
    <button
      ref={(element) => registerRowRef(id, element)}
      type="button"
      draggable
      className={[
        'lu-tree-row',
        'lu-focus',
        selected ? 'is-selected' : '',
        dragging ? 'is-dragging' : '',
        dropTarget ? 'is-drop-target' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        transform: `translateY(${start}px)`,
        paddingInlineStart: `${10 + depth * 14}px`,
        ['--lu-depth' as string]: String(depth)
      }}
      onClick={(event) => onClick(event, id)}
      onDoubleClick={() => onDoubleClick(id, hasChildren)}
      onDragStart={(event) => onDragStart(event, id)}
      onDragOver={(event) => onDragOver(event, id)}
      onDrop={(event) => onDrop(event, id)}
      onDragEnd={onDragEnd}
      data-id={id}
    >
      <span
        className={['lu-tree-row-toggle', expanded ? 'is-open' : ''].filter(Boolean).join(' ')}
        aria-hidden="true"
        data-role="toggle"
        onClick={(event) => {
          event.stopPropagation();
          onToggle(id, hasChildren);
        }}
      >
        {hasChildren ? (expanded || queryActive ? '-' : '+') : ''}
      </span>
      <span className="lu-tree-row-icons" aria-hidden="true">
        <span className="lu-tree-row-icon">{mainIcon}</span>
        {extraIcons.slice(0, 3).map((icon, index) => (
          <span className="lu-tree-row-icon lu-tree-row-icon-alt" key={`${id}-icon-${index}`}>
            {icon}
          </span>
        ))}
      </span>
      <span className="lu-tree-row-label" title={name}>
        {name}
      </span>
      <span className="lu-tree-row-right">{rightSlot}</span>
      {options.length > 0 ? (
        <select
          className="lu-tree-row-menu lu-focus"
          aria-label={`Actions for ${name}`}
          defaultValue=""
          onClick={(event) => event.stopPropagation()}
          onChange={(event) => {
            event.stopPropagation();
            if (!event.target.value) {
              return;
            }
            onOptionSelect(id, event.target.value);
            event.target.value = '';
          }}
        >
          <option value="">...</option>
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      ) : null}
    </button>
  );
});

function isAssetNode(node: TreeExplorerNode) {
  return ASSET_TYPES.has(node.type.toLowerCase());
}

function defaultIcon(type: string) {
  const key = type.toLowerCase();
  if (key.includes('light')) return 'L';
  if (key.includes('mesh')) return 'M';
  if (key.includes('camera')) return 'C';
  if (key.includes('group')) return 'G';
  if (key.includes('material')) return 'MT';
  if (key.includes('texture')) return 'TX';
  if (key.includes('scene')) return 'SC';
  return 'N';
}

function normalizeSet(ids?: string[]) {
  return new Set(ids ?? []);
}

function collectAncestorIds(nodeId: string, nodesById: Record<string, TreeExplorerNode>, target: Set<string>) {
  let current = nodesById[nodeId];
  while (current?.parentId) {
    target.add(current.parentId);
    current = nodesById[current.parentId];
  }
}

function flattenTree(
  rootIds: string[],
  childrenById: Record<string, string[]>,
  allowedIds: Set<string>,
  expanded: Set<string>,
  includeCollapsedChildren: boolean
) {
  const output: FlatNode[] = [];
  const stack: Array<{ id: string; depth: number }> = rootIds.slice().reverse().map((id) => ({ id, depth: 0 }));
  while (stack.length > 0) {
    const current = stack.pop() as { id: string; depth: number };
    if (!allowedIds.has(current.id)) {
      continue;
    }
    output.push({ id: current.id, depth: current.depth });
    const children = childrenById[current.id] ?? [];
    const canWalkChildren = includeCollapsedChildren || expanded.has(current.id);
    if (!canWalkChildren) {
      continue;
    }
    for (let idx = children.length - 1; idx >= 0; idx -= 1) {
      stack.push({ id: children[idx], depth: current.depth + 1 });
    }
  }
  return output;
}

function parseDraggedIds(event: DragEvent) {
  const raw = event.dataTransfer.getData('text/plain');
  if (!raw) {
    return [];
  }
  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function TreeExplorer({
  nodesById,
  childrenById,
  rootIds,
  expandedIds,
  selectedIds,
  onExpandedChange,
  onSelectedChange,
  onActivate,
  onMoveNodes,
  getIcon,
  renderIcon,
  getItemIcons,
  getItemOptions,
  onItemOptionSelect,
  renderRightSlot,
  className = '',
  style,
  scenes = ['Main Scene'],
  scene,
  onSceneChange,
  onCreateScene
}: TreeExplorerProps) {
  const isExpandedControlled = expandedIds !== undefined;
  const isSelectedControlled = selectedIds !== undefined;
  const [internalExpanded, setInternalExpanded] = useState<Set<string>>(normalizeSet(expandedIds));
  const [internalSelected, setInternalSelected] = useState<Set<string>>(normalizeSet(selectedIds));
  const [selectedAnchor, setSelectedAnchor] = useState<string | null>(selectedIds?.[0] ?? rootIds[0] ?? null);
  const [activeTab, setActiveTab] = useState<'objects' | 'assets'>('objects');
  const [queryInput, setQueryInput] = useState('');
  const [query, setQuery] = useState('');
  const [draggingIds, setDraggingIds] = useState<string[]>([]);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const rowRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  useEffect(() => {
    if (isExpandedControlled) {
      setInternalExpanded(normalizeSet(expandedIds));
    }
  }, [expandedIds, isExpandedControlled]);

  useEffect(() => {
    if (isSelectedControlled) {
      const next = normalizeSet(selectedIds);
      setInternalSelected(next);
      setSelectedAnchor(selectedIds?.[selectedIds.length - 1] ?? rootIds[0] ?? null);
    }
  }, [selectedIds, rootIds, isSelectedControlled]);

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(queryInput.trim().toLowerCase()), 200);
    return () => window.clearTimeout(timer);
  }, [queryInput]);

  const expandedSet = useMemo(
    () => (isExpandedControlled ? normalizeSet(expandedIds) : internalExpanded),
    [isExpandedControlled, expandedIds, internalExpanded]
  );
  const selectedSet = useMemo(
    () => (isSelectedControlled ? normalizeSet(selectedIds) : internalSelected),
    [isSelectedControlled, selectedIds, internalSelected]
  );

  const filteredNodeIds = useMemo(() => {
    const tabCandidates = Object.values(nodesById).filter((node) =>
      activeTab === 'assets' ? isAssetNode(node) : !isAssetNode(node)
    );
    const matched = new Set<string>();
    for (const node of tabCandidates) {
      if (!query) {
        matched.add(node.id);
        continue;
      }
      const text = `${node.name} ${node.type}`.toLowerCase();
      if (text.includes(query)) {
        matched.add(node.id);
      }
    }
    const withAncestors = new Set<string>(matched);
    for (const id of matched) {
      collectAncestorIds(id, nodesById, withAncestors);
    }
    return withAncestors;
  }, [activeTab, nodesById, query]);

  const visibleRows = useMemo(
    () => flattenTree(rootIds, childrenById, filteredNodeIds, expandedSet, query.length > 0),
    [rootIds, childrenById, filteredNodeIds, expandedSet, query]
  );

  const indexById = useMemo(() => {
    const result = new Map<string, number>();
    visibleRows.forEach((item, index) => result.set(item.id, index));
    return result;
  }, [visibleRows]);

  const emitExpanded = useCallback(
    (next: Set<string>) => {
      const ids = Array.from(next);
      if (!isExpandedControlled) {
        setInternalExpanded(next);
      }
      onExpandedChange?.(ids);
    },
    [isExpandedControlled, onExpandedChange]
  );

  const emitSelected = useCallback(
    (next: Set<string>, nextAnchor: string | null) => {
      const ids = Array.from(next);
      if (!isSelectedControlled) {
        setInternalSelected(next);
      }
      setSelectedAnchor(nextAnchor);
      onSelectedChange?.(ids);
    },
    [isSelectedControlled, onSelectedChange]
  );

  const toggleExpand = useCallback(
    (id: string) => {
      const next = new Set(expandedSet);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      emitExpanded(next);
    },
    [expandedSet, emitExpanded]
  );

  const selectSingle = useCallback(
    (id: string) => emitSelected(new Set([id]), id),
    [emitSelected]
  );

  const selectRange = useCallback(
    (id: string) => {
      if (!selectedAnchor) {
        selectSingle(id);
        return;
      }
      const start = indexById.get(selectedAnchor);
      const end = indexById.get(id);
      if (start === undefined || end === undefined) {
        selectSingle(id);
        return;
      }
      const [from, to] = start < end ? [start, end] : [end, start];
      const next = new Set<string>();
      for (let idx = from; idx <= to; idx += 1) {
        next.add(visibleRows[idx].id);
      }
      emitSelected(next, selectedAnchor);
    },
    [selectedAnchor, indexById, visibleRows, selectSingle, emitSelected]
  );

  const handleRowClick = useCallback(
    (event: MouseEvent, id: string) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-role="toggle"]') || target?.closest('.lu-tree-row-menu')) {
        return;
      }
      if (event.shiftKey) {
        selectRange(id);
        return;
      }
      if (event.metaKey || event.ctrlKey) {
        const next = new Set(selectedSet);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        emitSelected(next, id);
        return;
      }
      selectSingle(id);
    },
    [emitSelected, selectRange, selectSingle, selectedSet]
  );

  const handleRowDoubleClick = useCallback(
    (id: string, hasChildren: boolean) => {
      if (hasChildren) {
        toggleExpand(id);
      }
      onActivate?.(id);
    },
    [onActivate, toggleExpand]
  );

  const handleRowToggle = useCallback(
    (id: string, hasChildren: boolean) => {
      if (!hasChildren) {
        return;
      }
      toggleExpand(id);
    },
    [toggleExpand]
  );

  const handleRowDragStart = useCallback(
    (event: DragEvent, id: string) => {
      const sourceIds = selectedSet.has(id) && selectedSet.size > 0 ? Array.from(selectedSet) : [id];
      setDraggingIds(sourceIds);
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', sourceIds.join(','));
    },
    [selectedSet]
  );

  const handleRowDragOver = useCallback(
    (event: DragEvent, id: string) => {
      if (draggingIds.includes(id)) {
        return;
      }
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      setDropTargetId(id);
    },
    [draggingIds]
  );

  const handleRowDrop = useCallback(
    (event: DragEvent, targetId: string) => {
      event.preventDefault();
      const sourceIds = parseDraggedIds(event);
      const moving = sourceIds.length > 0 ? sourceIds : draggingIds;
      if (moving.length === 0 || moving.includes(targetId)) {
        setDropTargetId(null);
        setDraggingIds([]);
        return;
      }
      onMoveNodes?.(moving, targetId);
      setDropTargetId(null);
      setDraggingIds([]);
    },
    [draggingIds, onMoveNodes]
  );

  const handleRowDragEnd = useCallback(() => {
    setDropTargetId(null);
    setDraggingIds([]);
  }, []);

  const handleOptionSelect = useCallback(
    (nodeId: string, optionId: string) => {
      const node = nodesById[nodeId];
      if (!node) {
        return;
      }
      onItemOptionSelect?.(node, optionId);
    },
    [nodesById, onItemOptionSelect]
  );

  const registerRowRef = useCallback((id: string, element: HTMLButtonElement | null) => {
    if (!element) {
      rowRefs.current.delete(id);
      return;
    }
    rowRefs.current.set(id, element);
  }, []);

  const parentRef = useRef<HTMLDivElement | null>(null);
  const rowVirtualizer = useVirtualizer({
    count: visibleRows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: ROW_OVERSCAN
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const totalSize = rowVirtualizer.getTotalSize();

  useEffect(() => {
    if (!query || visibleRows.length === 0) {
      return;
    }
    const anchorVisible = selectedAnchor ? indexById.has(selectedAnchor) : false;
    if (!anchorVisible) {
      selectSingle(visibleRows[0].id);
    }
  }, [query, visibleRows, selectedAnchor, indexById, selectSingle]);

  useEffect(() => {
    const targetId = selectedAnchor && indexById.has(selectedAnchor) ? selectedAnchor : visibleRows[0]?.id;
    if (!targetId) {
      return;
    }
    const index = indexById.get(targetId);
    if (index === undefined) {
      return;
    }
    rowVirtualizer.scrollToIndex(index, { align: 'auto' });
    window.requestAnimationFrame(() => {
      rowRefs.current.get(targetId)?.focus();
    });
  }, [selectedAnchor, indexById, rowVirtualizer, visibleRows]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) {
        return;
      }
      if (visibleRows.length === 0) {
        return;
      }
      const currentId = selectedAnchor && indexById.has(selectedAnchor) ? selectedAnchor : visibleRows[0].id;
      const currentIndex = indexById.get(currentId) ?? 0;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        emitSelected(new Set(visibleRows.map((item) => item.id)), currentId);
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        const nextIndex = Math.min(currentIndex + 1, visibleRows.length - 1);
        selectSingle(visibleRows[nextIndex].id);
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        const nextIndex = Math.max(currentIndex - 1, 0);
        selectSingle(visibleRows[nextIndex].id);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const node = nodesById[currentId];
        if (expandedSet.has(currentId)) {
          toggleExpand(currentId);
          return;
        }
        if (node?.parentId) {
          selectSingle(node.parentId);
        }
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const children = childrenById[currentId] ?? [];
        if (children.length === 0) {
          return;
        }
        if (!expandedSet.has(currentId)) {
          toggleExpand(currentId);
          return;
        }
        selectSingle(children[0]);
      }
    },
    [childrenById, emitSelected, expandedSet, indexById, nodesById, selectSingle, selectedAnchor, toggleExpand, visibleRows]
  );

  const selectedScene = scene ?? scenes[0] ?? 'Scene';

  return (
    <section
      className={['lu-tree-explorer', 'lu-card', className].filter(Boolean).join(' ')}
      style={style}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <header className="lu-tree-header">
        <select
          className="lu-input-base lu-focus lu-tree-scene-select"
          value={selectedScene}
          onChange={(event) => onSceneChange?.(event.target.value)}
        >
          {scenes.map((entry) => (
            <option key={entry} value={entry}>
              {entry}
            </option>
          ))}
        </select>
        <IconButton icon="+" label="Create scene" onClick={() => onCreateScene?.()} />
      </header>

      <div className="lu-tree-tabs" role="tablist" aria-label="Tree explorer views">
        <button
          type="button"
          role="tab"
          className={['lu-tab-trigger', 'lu-focus', activeTab === 'objects' ? 'is-active' : ''].filter(Boolean).join(' ')}
          aria-selected={activeTab === 'objects'}
          onClick={() => setActiveTab('objects')}
        >
          Objects
        </button>
        <button
          type="button"
          role="tab"
          className={['lu-tab-trigger', 'lu-focus', activeTab === 'assets' ? 'is-active' : ''].filter(Boolean).join(' ')}
          aria-selected={activeTab === 'assets'}
          onClick={() => setActiveTab('assets')}
        >
          Assets
        </button>
      </div>

      <SearchInput
        value={queryInput}
        onChange={(event) => setQueryInput(event.target.value)}
        placeholder="Search objects or type..."
        aria-label="Search tree nodes"
      />

      <div className="lu-tree-list" ref={parentRef}>
        <div className="lu-tree-list-inner" style={{ height: `${totalSize}px` }}>
          {virtualItems.map((virtualItem) => {
            const item = visibleRows[virtualItem.index];
            const node = nodesById[item.id];
            if (!node) {
              return null;
            }
            const hasChildren = (childrenById[node.id]?.length ?? 0) > 0;
            const mainIcon = renderIcon ? renderIcon(node) : getIcon ? getIcon(node.type) : defaultIcon(node.type);
            return (
              <TreeRow
                key={virtualItem.key}
                id={node.id}
                name={node.name}
                depth={item.depth}
                start={virtualItem.start}
                hasChildren={hasChildren}
                selected={selectedSet.has(node.id)}
                expanded={expandedSet.has(node.id)}
                queryActive={query.length > 0}
                dragging={draggingIds.includes(node.id)}
                dropTarget={dropTargetId === node.id}
                mainIcon={mainIcon}
                extraIcons={getItemIcons?.(node) ?? []}
                options={getItemOptions?.(node) ?? []}
                rightSlot={renderRightSlot?.(node)}
                onClick={handleRowClick}
                onDoubleClick={handleRowDoubleClick}
                onToggle={handleRowToggle}
                onDragStart={handleRowDragStart}
                onDragOver={handleRowDragOver}
                onDrop={handleRowDrop}
                onDragEnd={handleRowDragEnd}
                onOptionSelect={handleOptionSelect}
                registerRowRef={registerRowRef}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
