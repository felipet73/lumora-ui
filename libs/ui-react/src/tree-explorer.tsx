import {
  useDeferredValue,
  memo,
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode
} from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { IconButton } from './icon-button';
import { TypeIcon, type LumoraNodeKind as IconLumoraNodeKind } from './icons';
import { SearchInput } from './search-input';

const ROW_HEIGHT = 34;
const ROW_OVERSCAN = 12;
const SEARCH_DEBOUNCE_MS = 250;
const SEARCH_RESULT_LIMIT = 5000;
const EMPTY_ITEM_ICONS: ReactNode[] = [];
const EMPTY_ITEM_OPTIONS: TreeItemOption[] = [];

type TreeExplorerNodeKind = IconLumoraNodeKind;

export interface BimMeta {
  schema?: string;
  ifcClass?: string;
  ifcGuid?: string;
  ifcType?: string;
  spatialPath?: string[];
}

export interface TreeNode {
  // View node id (Spatial / By Class / etc.)
  id: string;
  // Stable model object id shared across virtual views.
  elementId?: string;
  name: string;
  kind: TreeExplorerNodeKind;
  parentId?: string;
  bim?: BimMeta;
}

export type TreeExplorerNode = Omit<TreeNode, 'kind'> & {
  kind?: TreeExplorerNodeKind;
  // Legacy compatibility for existing stories/datasets.
  type?: string;
};

export type TreeItemOption = {
  id: string;
  label: string;
};

export type TreeDropPosition = 'inside' | 'before' | 'after';

export type TreeMovePayload = {
  draggedIds: string[];
  targetId: string;
  position: TreeDropPosition;
};

export type TreeCreateGroupPayload = {
  name: string;
  elementIds: string[];
};

export type TreeMoveToGroupPayload = {
  groupId: string;
  elementIds: string[];
};

export type TreeVisibilityMode = 'hide' | 'show' | 'isolate';

export type TreeVisibilityPayload = {
  elementIds: string[];
  mode: TreeVisibilityMode;
};

export type TreeAvailableGroup = {
  id: string;
  name: string;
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
  canDrop?: (payload: TreeMovePayload) => boolean;
  onMove?: (payload: TreeMovePayload) => void;
  onMoveNodes?: (sourceIds: string[], targetId: string) => void;
  onCreateGroup?: (payload: TreeCreateGroupPayload) => void;
  onMoveToGroup?: (payload: TreeMoveToGroupPayload) => void;
  onVisibilityChange?: (payload: TreeVisibilityPayload) => void;
  availableGroups?: TreeAvailableGroup[];
  getIcon?: (type: string) => ReactNode;
  renderIcon?: (node: TreeExplorerNode) => ReactNode;
  getItemIcons?: (node: TreeExplorerNode) => ReactNode[];
  getItemOptions?: (node: TreeExplorerNode) => TreeItemOption[];
  onItemOptionSelect?: (node: TreeExplorerNode, optionId: string) => void;
  renderRightSlot?: (node: TreeExplorerNode) => ReactNode;
  className?: string;
  style?: CSSProperties;
  isLoading?: boolean;
  loadingLabel?: string;
  skeletonRows?: number;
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
  hoverPosition: TreeDropPosition | null;
  canDrop: boolean;
  name: string;
  mainIcon: ReactNode;
  extraIcons: ReactNode[];
  options: TreeItemOption[];
  menuOpen: boolean;
  rightSlot?: ReactNode;
  onClick: (event: MouseEvent, id: string) => void;
  onDoubleClick: (id: string, hasChildren: boolean) => void;
  onToggle: (id: string, hasChildren: boolean) => void;
  onPointerDown: (event: PointerEvent, id: string) => void;
  onOptionSelect: (nodeId: string, optionId: string) => void;
  onMenuToggle: (nodeId: string) => void;
  registerRowRef: (id: string, element: HTMLDivElement | null) => void;
};

const ASSET_TYPES = new Set(['asset', 'material', 'texture', 'image', 'audio', 'video', 'font', 'file']);
const NON_ELEMENT_KINDS = new Set<TreeExplorerNodeKind>(['scene', 'group', 'folder', 'class', 'system', 'layer']);
const AUTO_EXPAND_HOVER_KINDS = new Set<TreeExplorerNodeKind>(['scene', 'group', 'folder']);

const TreeRow = memo(function TreeRow({
  id,
  depth,
  start,
  selected,
  expanded,
  queryActive,
  hasChildren,
  dragging,
  hoverPosition,
  canDrop,
  name,
  mainIcon,
  extraIcons,
  options,
  menuOpen,
  rightSlot,
  onClick,
  onDoubleClick,
  onToggle,
  onPointerDown,
  onOptionSelect,
  onMenuToggle,
  registerRowRef
}: TreeRowProps) {
  return (
    <div
      ref={(element) => registerRowRef(id, element)}
      role="button"
      tabIndex={-1}
      title={name}
      className={[
        'lu-tree-row',
        'lu-focus',
        selected ? 'is-selected' : '',
        dragging ? 'is-dragging' : '',
        hoverPosition ? `is-drop-${hoverPosition}` : '',
        hoverPosition && !canDrop ? 'is-drop-invalid' : '',
        menuOpen ? 'is-menu-open' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        transform: `translateY(${start}px)`,
        ['--lu-indent' as string]: `${depth * 9}px`,
        ['--lu-depth' as string]: String(depth)
      }}
      onClick={(event) => onClick(event, id)}
      onDoubleClick={() => onDoubleClick(id, hasChildren)}
      onPointerDown={(event) => onPointerDown(event, id)}
      data-id={id}
    >
      <div className="lu-tree-row-shell">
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
        <span className="lu-tree-row-icon" aria-hidden="true">
          {mainIcon}
        </span>
        <span className="lu-tree-row-label-wrap">
          <span className="lu-tree-row-label" title={name}>
            {name}
          </span>
          <span className="lu-tree-row-label-icons" aria-hidden="true">
            {extraIcons.slice(0, 3).map((icon, index) => (
              <span className="lu-tree-row-icon lu-tree-row-icon-alt" key={`${id}-icon-${index}`}>
                {icon}
              </span>
            ))}
          </span>
        </span>
        <span className="lu-tree-row-right">{rightSlot}</span>
        {options.length > 0 ? (
          <span className="lu-tree-row-menu-wrap">
            <button
              type="button"
              className="lu-tree-row-menu-trigger lu-focus"
              aria-label={`Open menu for ${name}`}
              data-role="menu-trigger"
              onClick={(event) => {
                event.stopPropagation();
                onMenuToggle(id);
              }}
            >
              ...
            </button>
            <div
              className={['lu-tree-row-menu', menuOpen ? 'is-open' : ''].filter(Boolean).join(' ')}
              onClick={(event) => event.stopPropagation()}
            >
              {options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="lu-tree-row-menu-item"
                  onClick={() => onOptionSelect(id, option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </span>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
});

function getNodeKind(node: TreeExplorerNode): TreeExplorerNodeKind {
  if (node.kind) {
    return node.kind;
  }
  const type = (node.type ?? '').toLowerCase();
  if (NON_ELEMENT_KINDS.has(type as TreeExplorerNodeKind)) {
    return type as TreeExplorerNodeKind;
  }
  if (!type) {
    return 'unknown';
  }
  return 'element';
}

function getNodeTypeLabel(node: TreeExplorerNode) {
  return node.type ?? node.bim?.ifcClass ?? node.kind ?? 'unknown';
}

function resolveSelectableId(node: TreeExplorerNode) {
  return node.elementId ?? node.id;
}

function getNodeBySelectableId(nodesById: Record<string, TreeExplorerNode>, selectableId: string) {
  return Object.values(nodesById).find((node) => resolveSelectableId(node) === selectableId) ?? null;
}

function findNodeIdBySelectionId(nodesById: Record<string, TreeExplorerNode>, selectionId?: string) {
  if (!selectionId) {
    return null;
  }
  const entries = Object.values(nodesById);
  const match = entries.find((node) => resolveSelectableId(node) === selectionId);
  return match?.id ?? null;
}

function isAssetNode(node: TreeExplorerNode) {
  const kind = getNodeKind(node);
  if (kind !== 'element') {
    return kind === 'layer';
  }
  const source = `${node.type ?? ''} ${node.bim?.ifcClass ?? ''}`.toLowerCase();
  return Array.from(ASSET_TYPES).some((token) => source.includes(token));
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

type NavigationDirection = 'up' | 'down';

export function TreeExplorer({
  nodesById,
  childrenById,
  rootIds,
  expandedIds,
  selectedIds,
  onExpandedChange,
  onSelectedChange,
  onActivate,
  canDrop,
  onMove,
  onMoveNodes,
  onCreateGroup,
  onMoveToGroup,
  onVisibilityChange,
  availableGroups = [],
  getIcon,
  renderIcon,
  getItemIcons,
  getItemOptions,
  onItemOptionSelect,
  renderRightSlot,
  className = '',
  style,
  isLoading = false,
  loadingLabel = 'Loading scene graph...',
  skeletonRows = 12,
  scenes = ['Main Scene'],
  scene,
  onSceneChange,
  onCreateScene
}: TreeExplorerProps) {
  const isExpandedControlled = expandedIds !== undefined;
  const isSelectedControlled = selectedIds !== undefined;
  const [internalExpanded, setInternalExpanded] = useState<Set<string>>(normalizeSet(expandedIds));
  const [internalSelected, setInternalSelected] = useState<Set<string>>(normalizeSet(selectedIds));
  const [selectedAnchor, setSelectedAnchor] = useState<string | null>(
    findNodeIdBySelectionId(nodesById, selectedIds?.[0]) ?? rootIds[0] ?? null
  );
  const [activeTab, setActiveTab] = useState<'objects' | 'assets'>('objects');
  const [searchText, setSearchText] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [dragIds, setDragIds] = useState<string[]>([]);
  const [hoverTarget, setHoverTarget] = useState<{ id: string; position: TreeDropPosition } | null>(null);
  const [hoverCanDrop, setHoverCanDrop] = useState(true);
  const [quickActionMode, setQuickActionMode] = useState<'group' | 'move' | null>(null);
  const [newGroupName, setNewGroupName] = useState('');
  const [targetGroupId, setTargetGroupId] = useState<string>('');
  const [dataVersion, setDataVersion] = useState(0);
  const [isSearchPending, startSearchTransition] = useTransition();
  const parentRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const dragGhostRef = useRef<HTMLDivElement | null>(null);
  const pendingDragRef = useRef<{ id: string; pointerId: number; x: number; y: number } | null>(null);
  const dragMoveRafRef = useRef<number | null>(null);
  const dragMovePointerRef = useRef<{ x: number; y: number } | null>(null);
  const autoScrollRafRef = useRef<number | null>(null);
  const autoScrollVelocityRef = useRef(0);
  const hoverExpandTimerRef = useRef<number | null>(null);
  const expandedDuringDragRef = useRef<Set<string>>(new Set());
  const suppressClickRef = useRef(false);
  const holdDirectionRef = useRef<NavigationDirection | null>(null);
  const holdRafRef = useRef<number | null>(null);
  const holdLastTsRef = useRef(0);
  const itemIconsCacheRef = useRef<Map<string, ReactNode[]>>(new Map());
  const itemOptionsCacheRef = useRef<Map<string, TreeItemOption[]>>(new Map());
  const rightSlotCacheRef = useRef<Map<string, ReactNode | undefined>>(new Map());
  const mainIconCacheRef = useRef<Map<string, ReactNode>>(new Map());
  const deferredQuery = useDeferredValue(appliedQuery);

  useEffect(() => {
    if (isExpandedControlled) {
      setInternalExpanded(normalizeSet(expandedIds));
    }
  }, [expandedIds, isExpandedControlled]);

  useEffect(() => {
    if (isSelectedControlled) {
      const next = normalizeSet(selectedIds);
      setInternalSelected(next);
      const nextAnchorId = findNodeIdBySelectionId(nodesById, selectedIds?.[selectedIds.length - 1]) ?? rootIds[0] ?? null;
      setSelectedAnchor(nextAnchorId);
    }
  }, [selectedIds, rootIds, isSelectedControlled, nodesById]);

  useEffect(() => {
    setDataVersion((prev) => prev + 1);
  }, [nodesById, childrenById, rootIds]);

  useEffect(() => {
    const timer = window.setTimeout(() => setAppliedQuery(searchText.trim().toLowerCase()), SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    if (!menuOpenId) {
      return;
    }
    const onPointerDown = () => setMenuOpenId(null);
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpenId]);

  const expandedSet = useMemo(
    () => (isExpandedControlled ? normalizeSet(expandedIds) : internalExpanded),
    [isExpandedControlled, expandedIds, internalExpanded]
  );
  const selectedSet = useMemo(
    () => (isSelectedControlled ? normalizeSet(selectedIds) : internalSelected),
    [isSelectedControlled, selectedIds, internalSelected]
  );
  const selectedElementIds = useMemo(() => Array.from(selectedSet), [selectedSet]);
  const hasSelection = selectedElementIds.length > 0;

  useEffect(() => {
    if (!hasSelection) {
      setQuickActionMode(null);
      setNewGroupName('');
      setTargetGroupId('');
    }
  }, [hasSelection]);

  const searchIndex = useMemo(() => {
    const index = new Map<string, { searchableText: string; isAsset: boolean }>();
    Object.values(nodesById).forEach((node) => {
      index.set(node.id, {
        searchableText: `${node.name} ${node.type ?? ''} ${node.bim?.ifcClass ?? ''} ${node.bim?.ifcGuid ?? ''}`.toLowerCase(),
        isAsset: isAssetNode(node)
      });
    });
    return index;
  }, [nodesById]);

  const computeFilteredNodeIds = useCallback((nextQuery: string, nextTab: 'objects' | 'assets') => {
    const matched = new Set<string>();
    let count = 0;
    for (const [nodeId, entry] of searchIndex.entries()) {
      if (nextTab === 'assets' ? !entry.isAsset : entry.isAsset) {
        continue;
      }
      if (!nextQuery) {
        matched.add(nodeId);
        continue;
      }
      if (entry.searchableText.includes(nextQuery)) {
        matched.add(nodeId);
        count += 1;
        if (count >= SEARCH_RESULT_LIMIT) {
          break;
        }
      }
    }
    const withAncestors = new Set<string>(matched);
    for (const id of matched) {
      collectAncestorIds(id, nodesById, withAncestors);
    }
    return withAncestors;
  }, [nodesById, searchIndex]);

  const [filteredNodeIds, setFilteredNodeIds] = useState<Set<string>>(() =>
    computeFilteredNodeIds('', 'objects')
  );

  useEffect(() => {
    startSearchTransition(() => {
      setFilteredNodeIds(computeFilteredNodeIds(deferredQuery, activeTab));
    });
  }, [activeTab, computeFilteredNodeIds, deferredQuery, dataVersion]);

  const computedVisibleRows = useMemo(
    () => flattenTree(rootIds, childrenById, filteredNodeIds, expandedSet, deferredQuery.length > 0),
    [rootIds, childrenById, filteredNodeIds, expandedSet, deferredQuery, dataVersion]
  );
  const visibleRows = isLoading ? [] : computedVisibleRows;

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
      startTransition(() => {
        if (!isSelectedControlled) {
          setInternalSelected(next);
        }
        setSelectedAnchor(nextAnchor);
        onSelectedChange?.(ids);
      });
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
    (id: string) => {
      const node = nodesById[id];
      if (!node) {
        return;
      }
      emitSelected(new Set([resolveSelectableId(node)]), id);
    },
    [emitSelected, nodesById]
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
        const node = nodesById[visibleRows[idx].id];
        if (node) {
          next.add(resolveSelectableId(node));
        }
      }
      startTransition(() => emitSelected(next, selectedAnchor));
    },
    [selectedAnchor, indexById, visibleRows, nodesById, selectSingle, emitSelected]
  );

  const handleRowClick = useCallback(
    (event: MouseEvent, id: string) => {
      if (suppressClickRef.current) {
        suppressClickRef.current = false;
        return;
      }
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-role="toggle"]') || target?.closest('[data-role="menu-trigger"]') || target?.closest('.lu-tree-row-menu')) {
        return;
      }
      setMenuOpenId(null);
      if (event.shiftKey) {
        selectRange(id);
        return;
      }
      if (event.metaKey || event.ctrlKey) {
        const node = nodesById[id];
        if (!node) {
          return;
        }
        const selectionId = resolveSelectableId(node);
        const next = new Set(selectedSet);
        if (next.has(selectionId)) {
          next.delete(selectionId);
        } else {
          next.add(selectionId);
        }
        emitSelected(next, id);
        return;
      }
      selectSingle(id);
    },
    [emitSelected, nodesById, selectRange, selectSingle, selectedSet]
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

  const evaluateDrop = useCallback(
    (payload: TreeMovePayload) => {
      if (payload.draggedIds.length === 0 || payload.draggedIds.includes(payload.targetId)) {
        return false;
      }
      if (canDrop && !canDrop(payload)) {
        return false;
      }
      return true;
    },
    [canDrop]
  );

  useEffect(() => {
    itemIconsCacheRef.current.clear();
  }, [nodesById, getItemIcons]);

  useEffect(() => {
    itemOptionsCacheRef.current.clear();
  }, [nodesById, getItemOptions]);

  useEffect(() => {
    rightSlotCacheRef.current.clear();
  }, [nodesById, renderRightSlot]);

  useEffect(() => {
    mainIconCacheRef.current.clear();
  }, [nodesById, getIcon, renderIcon]);

  const getCachedItemIcons = useCallback(
    (node: TreeExplorerNode) => {
      if (!getItemIcons) {
        return EMPTY_ITEM_ICONS;
      }
      const cached = itemIconsCacheRef.current.get(node.id);
      if (cached) {
        return cached;
      }
      const next = (getItemIcons(node) ?? EMPTY_ITEM_ICONS).slice(0, 3);
      itemIconsCacheRef.current.set(node.id, next);
      return next;
    },
    [getItemIcons]
  );

  const getCachedItemOptions = useCallback(
    (node: TreeExplorerNode) => {
      if (!getItemOptions) {
        return EMPTY_ITEM_OPTIONS;
      }
      const cached = itemOptionsCacheRef.current.get(node.id);
      if (cached) {
        return cached;
      }
      const next = getItemOptions(node) ?? EMPTY_ITEM_OPTIONS;
      itemOptionsCacheRef.current.set(node.id, next);
      return next;
    },
    [getItemOptions]
  );

  const getCachedRightSlot = useCallback(
    (node: TreeExplorerNode) => {
      if (!renderRightSlot) {
        return undefined;
      }
      if (rightSlotCacheRef.current.has(node.id)) {
        return rightSlotCacheRef.current.get(node.id);
      }
      const next = renderRightSlot(node);
      rightSlotCacheRef.current.set(node.id, next);
      return next;
    },
    [renderRightSlot]
  );

  const getCachedMainIcon = useCallback(
    (node: TreeExplorerNode, isSelected: boolean) => {
      const key = `${node.id}:${isSelected ? 1 : 0}`;
      const cached = mainIconCacheRef.current.get(key);
      if (cached) {
        return cached;
      }
      const next = renderIcon ? (
        renderIcon(node)
      ) : getIcon ? (
        getIcon(getNodeTypeLabel(node))
      ) : (
        <TypeIcon
          kind={getNodeKind(node)}
          ifcClass={node.bim?.ifcClass}
          type={getNodeTypeLabel(node)}
          size="xs"
          selected={isSelected}
        />
      );
      mainIconCacheRef.current.set(key, next);
      return next;
    },
    [getIcon, renderIcon]
  );

  const resolveDropTargetFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const element = document.elementFromPoint(clientX, clientY) as HTMLElement | null;
      const row = element?.closest('.lu-tree-row') as HTMLElement | null;
      if (!row) {
        return null;
      }
      const id = row.dataset.id;
      if (!id) {
        return null;
      }
      const rect = row.getBoundingClientRect();
      const ratio = rect.height <= 0 ? 0.5 : (clientY - rect.top) / rect.height;
      const position: TreeDropPosition = ratio < 0.25 ? 'before' : ratio > 0.75 ? 'after' : 'inside';
      return { id, position };
    },
    []
  );

  const updateDragGhostPosition = useCallback((x: number, y: number) => {
    if (!dragGhostRef.current) {
      return;
    }
    dragGhostRef.current.style.transform = `translate(${x + 14}px, ${y + 14}px)`;
  }, []);

  const stopAutoScroll = useCallback(() => {
    autoScrollVelocityRef.current = 0;
    if (autoScrollRafRef.current !== null) {
      window.cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = null;
    }
  }, []);

  const startAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current !== null) {
      return;
    }
    const tick = () => {
      const element = parentRef.current;
      const velocity = autoScrollVelocityRef.current;
      if (!element || velocity === 0) {
        autoScrollRafRef.current = null;
        return;
      }
      element.scrollTop += velocity;
      autoScrollRafRef.current = window.requestAnimationFrame(tick);
    };
    autoScrollRafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const setAutoScrollFromPointer = useCallback(
    (pointerY: number) => {
      const element = parentRef.current;
      if (!element) {
        stopAutoScroll();
        return;
      }
      const rect = element.getBoundingClientRect();
      const edge = 40;
      let velocity = 0;

      if (pointerY <= rect.top + edge) {
        const ratio = (rect.top + edge - pointerY) / edge;
        velocity = -Math.min(16, Math.max(2, ratio * 16));
      } else if (pointerY >= rect.bottom - edge) {
        const ratio = (pointerY - (rect.bottom - edge)) / edge;
        velocity = Math.min(16, Math.max(2, ratio * 16));
      }

      autoScrollVelocityRef.current = velocity;
      if (velocity === 0) {
        stopAutoScroll();
      } else {
        startAutoScroll();
      }
    },
    [startAutoScroll, stopAutoScroll]
  );

  const handlePointerMove = useCallback(
    (event: globalThis.PointerEvent) => {
      if (!pendingDragRef.current && !dragging) {
        return;
      }
      if (pendingDragRef.current && event.pointerId !== pendingDragRef.current.pointerId) {
        return;
      }
      dragMovePointerRef.current = { x: event.clientX, y: event.clientY };
      if (dragMoveRafRef.current !== null) {
        return;
      }
      dragMoveRafRef.current = window.requestAnimationFrame(() => {
        dragMoveRafRef.current = null;
        const pointer = dragMovePointerRef.current;
        if (!pointer) {
          return;
        }

        const pending = pendingDragRef.current;
        let nextDragging = dragging;
        if (pending) {
          const dx = Math.abs(pointer.x - pending.x);
          const dy = Math.abs(pointer.y - pending.y);
          if (Math.max(dx, dy) >= 5) {
            pendingDragRef.current = null;
            const pendingNode = nodesById[pending.id];
            const pendingSelectionId = pendingNode ? resolveSelectableId(pendingNode) : pending.id;
            const dragFromSelection = selectedSet.has(pendingSelectionId) && selectedSet.size > 0;
            const sourceIds = dragFromSelection ? Array.from(selectedSet) : [pendingSelectionId];
            if (!dragFromSelection) {
              emitSelected(new Set([pendingSelectionId]), pending.id);
            }
            setDragIds(sourceIds);
            setDragging(true);
            expandedDuringDragRef.current.clear();
            suppressClickRef.current = true;
            nextDragging = true;
          }
        }

        if (!nextDragging) {
          return;
        }

        updateDragGhostPosition(pointer.x, pointer.y);
        setAutoScrollFromPointer(pointer.y);

        const nextHover = resolveDropTargetFromPointer(pointer.x, pointer.y);
        if (nextHover) {
          const hoveredDragIds = dragIds.length > 0 ? dragIds : selectedSet.size > 0 ? Array.from(selectedSet) : [];
          const payload: TreeMovePayload = {
            draggedIds: hoveredDragIds,
            targetId: nextHover.id,
            position: nextHover.position
          };
          const nextAllowed = evaluateDrop(payload);
          setHoverCanDrop((prev) => (prev === nextAllowed ? prev : nextAllowed));
        } else {
          setHoverCanDrop((prev) => (prev === true ? prev : true));
        }
        setHoverTarget((prev) => {
          if (prev?.id === nextHover?.id && prev?.position === nextHover?.position) {
            return prev;
          }
          return nextHover;
        });
      });
    },
    [
      dragIds,
      dragging,
      emitSelected,
      evaluateDrop,
      nodesById,
      resolveDropTargetFromPointer,
      selectedSet,
      setAutoScrollFromPointer,
      updateDragGhostPosition
    ]
  );

  const resetDragState = useCallback(() => {
    if (dragMoveRafRef.current !== null) {
      window.cancelAnimationFrame(dragMoveRafRef.current);
      dragMoveRafRef.current = null;
    }
    dragMovePointerRef.current = null;
    pendingDragRef.current = null;
    expandedDuringDragRef.current.clear();
    if (hoverExpandTimerRef.current !== null) {
      window.clearTimeout(hoverExpandTimerRef.current);
      hoverExpandTimerRef.current = null;
    }
    stopAutoScroll();
    setDragging(false);
    setDragIds([]);
    setHoverTarget(null);
    setHoverCanDrop(true);
    if (dragGhostRef.current) {
      dragGhostRef.current.style.transform = 'translate(-9999px, -9999px)';
    }
  }, [stopAutoScroll]);

  const handlePointerUp = useCallback(() => {
    if (dragging && hoverTarget) {
      const payload: TreeMovePayload = {
        draggedIds: dragIds,
        targetId: hoverTarget.id,
        position: hoverTarget.position
      };
      if (evaluateDrop(payload)) {
        onMove?.(payload);
        if (!onMove && onMoveNodes) {
          onMoveNodes(payload.draggedIds, payload.targetId);
        }
      }
    }
    resetDragState();
  }, [dragging, hoverTarget, dragIds, evaluateDrop, onMove, onMoveNodes, resetDragState]);

  const handleRowPointerDown = useCallback(
    (event: PointerEvent, id: string) => {
      const target = event.target as HTMLElement | null;
      if (!target || target.closest('[data-role="toggle"]') || target.closest('[data-role="menu-trigger"]') || target.closest('.lu-tree-row-menu')) {
        return;
      }
      pendingDragRef.current = { id, pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    },
    []
  );

  const handleOptionSelect = useCallback(
    (nodeId: string, optionId: string) => {
      const node = nodesById[nodeId];
      if (!node) {
        return;
      }
      setMenuOpenId(null);
      onItemOptionSelect?.(node, optionId);
    },
    [nodesById, onItemOptionSelect]
  );

  const handleMenuToggle = useCallback((nodeId: string) => {
    setMenuOpenId((prev) => (prev === nodeId ? null : nodeId));
  }, []);

  const registerRowRef = useCallback((id: string, element: HTMLDivElement | null) => {
    if (!element) {
      rowRefs.current.delete(id);
      return;
    }
    rowRefs.current.set(id, element);
  }, []);

  const stopHoldNavigation = useCallback(() => {
    holdDirectionRef.current = null;
    holdLastTsRef.current = 0;
    if (holdRafRef.current !== null) {
      window.cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
  }, []);

  useEffect(() => stopHoldNavigation, [stopHoldNavigation]);

  useEffect(() => {
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  useEffect(() => {
    if (!dragging || !hoverTarget || hoverTarget.position !== 'inside') {
      if (hoverExpandTimerRef.current !== null) {
        window.clearTimeout(hoverExpandTimerRef.current);
        hoverExpandTimerRef.current = null;
      }
      return;
    }

    const targetId = hoverTarget.id;
    const targetNode = nodesById[targetId];
    const targetKind = targetNode ? getNodeKind(targetNode) : 'unknown';
    const hasChildren = (childrenById[targetId]?.length ?? 0) > 0;
    const alreadyExpanded = expandedSet.has(targetId);
    const alreadyExpandedDuringDrag = expandedDuringDragRef.current.has(targetId);
    const canAutoExpandKind = AUTO_EXPAND_HOVER_KINDS.has(targetKind);

    if (!hasChildren || !canAutoExpandKind || alreadyExpanded || alreadyExpandedDuringDrag || !hoverCanDrop) {
      if (hoverExpandTimerRef.current !== null) {
        window.clearTimeout(hoverExpandTimerRef.current);
        hoverExpandTimerRef.current = null;
      }
      return;
    }

    hoverExpandTimerRef.current = window.setTimeout(() => {
      expandedDuringDragRef.current.add(targetId);
      const next = new Set(expandedSet);
      next.add(targetId);
      emitExpanded(next);
    }, 700);

    return () => {
      if (hoverExpandTimerRef.current !== null) {
        window.clearTimeout(hoverExpandTimerRef.current);
        hoverExpandTimerRef.current = null;
      }
    };
  }, [childrenById, dragging, emitExpanded, expandedSet, hoverCanDrop, hoverTarget, nodesById]);

  const rowVirtualizer = useVirtualizer({
    count: visibleRows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: ROW_OVERSCAN
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const totalSize = rowVirtualizer.getTotalSize();

  useEffect(() => {
    if (!deferredQuery || visibleRows.length === 0) {
      return;
    }
    const anchorVisible = selectedAnchor ? indexById.has(selectedAnchor) : false;
    if (!anchorVisible) {
      selectSingle(visibleRows[0].id);
    }
  }, [deferredQuery, visibleRows, selectedAnchor, indexById, selectSingle]);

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
      if (isLoading) {
        return;
      }
      if (visibleRows.length === 0) {
        return;
      }
      const currentId = selectedAnchor && indexById.has(selectedAnchor) ? selectedAnchor : visibleRows[0].id;
      const currentIndex = indexById.get(currentId) ?? 0;
      const moveSelectionBy = (direction: NavigationDirection) => {
        const delta = direction === 'down' ? 1 : -1;
        const nextIndex = Math.min(Math.max(currentIndex + delta, 0), visibleRows.length - 1);
        selectSingle(visibleRows[nextIndex].id);
      };

      const startHoldNavigation = (direction: NavigationDirection) => {
        holdDirectionRef.current = direction;
        if (holdRafRef.current !== null) {
          return;
        }
        holdLastTsRef.current = performance.now();
        const tick = (ts: number) => {
          const activeDirection = holdDirectionRef.current;
          if (!activeDirection) {
            holdRafRef.current = null;
            return;
          }
          if (ts - holdLastTsRef.current >= 48) {
            moveSelectionBy(activeDirection);
            holdLastTsRef.current = ts;
          }
          holdRafRef.current = window.requestAnimationFrame(tick);
        };
        holdRafRef.current = window.requestAnimationFrame(tick);
      };

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        const next = new Set<string>();
        visibleRows.forEach((item) => {
          const node = nodesById[item.id];
          if (node) {
            next.add(resolveSelectableId(node));
          }
        });
        emitSelected(next, currentId);
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (!event.repeat) {
          moveSelectionBy('down');
        }
        startHoldNavigation('down');
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (!event.repeat) {
          moveSelectionBy('up');
        }
        startHoldNavigation('up');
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
      if (event.key === 'Escape') {
        stopHoldNavigation();
      }
    },
    [
      childrenById,
      emitSelected,
      expandedSet,
      indexById,
      isLoading,
      nodesById,
      selectSingle,
      selectedAnchor,
      stopHoldNavigation,
      toggleExpand,
      visibleRows
    ]
  );

  const selectedScene = scene ?? scenes[0] ?? 'Scene';
  const nameBySelectionId = useMemo(() => {
    const map = new Map<string, string>();
    Object.values(nodesById).forEach((node) => {
      const key = resolveSelectableId(node);
      if (!map.has(key)) {
        map.set(key, node.name);
      }
    });
    return map;
  }, [nodesById]);

  const dragPreviewLabel = useMemo(() => {
    if (!dragging || dragIds.length === 0) {
      return null;
    }
    const first = nameBySelectionId.get(dragIds[0]) ?? dragIds[0];
    if (dragIds.length === 1) {
      return first;
    }
    return `${first} +${dragIds.length - 1}`;
  }, [dragging, dragIds, nameBySelectionId]);

  const dragPreviewNode = useMemo(() => {
    if (!dragging || dragIds.length === 0) {
      return null;
    }
    return getNodeBySelectableId(nodesById, dragIds[0]);
  }, [dragIds, dragging, nodesById]);

  const canShowQuickActions =
    hasSelection && (Boolean(onCreateGroup) || Boolean(onMoveToGroup) || Boolean(onVisibilityChange));
  const showSkeletonState = isLoading || isSearchPending;
  const skeletonLabel = isLoading ? loadingLabel : 'Searching...';
  const effectiveSkeletonRows = isLoading ? skeletonRows : Math.min(8, Math.max(4, skeletonRows));

  return (
    <section
      className={['lu-tree-explorer', 'lu-card', className].filter(Boolean).join(' ')}
      style={style}
      onKeyDown={handleKeyDown}
      onKeyUp={(event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          stopHoldNavigation();
        }
      }}
      onBlur={() => {
        stopHoldNavigation();
        resetDragState();
      }}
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

      {canShowQuickActions ? (
        <div className="lu-tree-quick-actions lu-panel" role="toolbar" aria-label="Tree quick actions">
          <div className="lu-tree-quick-actions-row">
            {onCreateGroup ? (
              <button
                type="button"
                className="lu-button-base lu-focus lu-tree-quick-action-btn"
                aria-label="Create group from selection"
                onClick={() => {
                  setQuickActionMode((prev) => (prev === 'group' ? null : 'group'));
                  setNewGroupName('');
                }}
              >
                Group
              </button>
            ) : null}
            {onMoveToGroup ? (
              <button
                type="button"
                className="lu-button-base lu-focus lu-tree-quick-action-btn"
                aria-label="Move selection to group"
                onClick={() => {
                  setQuickActionMode((prev) => (prev === 'move' ? null : 'move'));
                  if (!targetGroupId && availableGroups[0]) {
                    setTargetGroupId(availableGroups[0].id);
                  }
                }}
              >
                Move
              </button>
            ) : null}
            {onVisibilityChange ? (
              <>
                <button
                  type="button"
                  className="lu-button-base lu-focus lu-tree-quick-action-btn"
                  aria-label="Hide selection"
                  onClick={() => onVisibilityChange({ elementIds: selectedElementIds, mode: 'hide' })}
                >
                  Hide
                </button>
                <button
                  type="button"
                  className="lu-button-base lu-focus lu-tree-quick-action-btn"
                  aria-label="Isolate selection"
                  onClick={() => onVisibilityChange({ elementIds: selectedElementIds, mode: 'isolate' })}
                >
                  Isolate
                </button>
                <button
                  type="button"
                  className="lu-button-base lu-focus lu-tree-quick-action-btn"
                  aria-label="Show selection"
                  onClick={() => onVisibilityChange({ elementIds: selectedElementIds, mode: 'show' })}
                >
                  Show
                </button>
              </>
            ) : null}
          </div>

          {quickActionMode === 'group' && onCreateGroup ? (
            <div className="lu-tree-quick-actions-inline">
              <input
                className="lu-input-base lu-focus"
                value={newGroupName}
                onChange={(event) => setNewGroupName(event.target.value)}
                placeholder="Group name"
                aria-label="New group name"
              />
              <button
                type="button"
                className="lu-button-base lu-focus lu-tree-quick-action-btn"
                disabled={!newGroupName.trim()}
                onClick={() => {
                  const name = newGroupName.trim();
                  if (!name) {
                    return;
                  }
                  onCreateGroup({ name, elementIds: selectedElementIds });
                  setNewGroupName('');
                  setQuickActionMode(null);
                }}
              >
                Create
              </button>
            </div>
          ) : null}

          {quickActionMode === 'move' && onMoveToGroup ? (
            <div className="lu-tree-quick-actions-inline">
              <select
                className="lu-input-base lu-focus"
                value={targetGroupId}
                onChange={(event) => setTargetGroupId(event.target.value)}
                aria-label="Select target group"
              >
                {availableGroups.length === 0 ? (
                  <option value="">No groups</option>
                ) : (
                  availableGroups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.name}
                    </option>
                  ))
                )}
              </select>
              <button
                type="button"
                className="lu-button-base lu-focus lu-tree-quick-action-btn"
                disabled={!targetGroupId || availableGroups.length === 0}
                onClick={() => {
                  if (!targetGroupId) {
                    return;
                  }
                  onMoveToGroup({ groupId: targetGroupId, elementIds: selectedElementIds });
                  setQuickActionMode(null);
                }}
              >
                Apply
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <SearchInput
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search objects or type..."
        aria-label="Search tree nodes"
      />
      {dragPreviewLabel ? (
        <div className="lu-tree-drag-banner is-fixed" role="status" aria-live="polite">
          <span className="lu-tree-drag-preview-icon" aria-hidden="true">
            {dragPreviewNode ? (
              <TypeIcon
                kind={getNodeKind(dragPreviewNode)}
                ifcClass={dragPreviewNode.bim?.ifcClass}
                type={getNodeTypeLabel(dragPreviewNode)}
                size="xs"
              />
            ) : (
              <span className="lu-tree-drag-preview-count">{dragIds.length}</span>
            )}
          </span>
          <span className={['lu-tree-drag-preview-label', dragIds.length === 1 ? 'is-single' : ''].filter(Boolean).join(' ')}>
            {dragIds.length === 1 ? dragPreviewLabel : `${dragIds.length} items`}
          </span>
        </div>
      ) : null}
      {dragPreviewLabel ? (
        <div ref={dragGhostRef} className="lu-tree-drag-ghost" aria-hidden="true">
          <span className="lu-tree-drag-preview-icon">
            {dragPreviewNode ? (
              <TypeIcon
                kind={getNodeKind(dragPreviewNode)}
                ifcClass={dragPreviewNode.bim?.ifcClass}
                type={getNodeTypeLabel(dragPreviewNode)}
                size="xs"
              />
            ) : (
              <span className="lu-tree-drag-preview-count">{dragIds.length}</span>
            )}
          </span>
          <span className={['lu-tree-drag-preview-label', dragIds.length === 1 ? 'is-single' : ''].filter(Boolean).join(' ')}>
            {dragIds.length === 1 ? dragPreviewLabel : `${dragIds.length} items`}
          </span>
        </div>
      ) : null}

      <div className="lu-tree-list" ref={parentRef}>
        <div
          className={['lu-tree-list-inner', showSkeletonState ? 'is-muted' : ''].filter(Boolean).join(' ')}
          style={{ height: `${totalSize}px` }}
        >
          {virtualItems.map((virtualItem) => {
            const item = visibleRows[virtualItem.index];
            const node = nodesById[item.id];
            if (!node) {
              return null;
            }
            const hasChildren = (childrenById[node.id]?.length ?? 0) > 0;
            const selectionId = resolveSelectableId(node);
            const isSelected = selectedSet.has(selectionId);
            return (
              <TreeRow
                key={virtualItem.key}
                id={node.id}
                name={node.name}
                depth={item.depth}
                start={virtualItem.start}
                hasChildren={hasChildren}
                selected={isSelected}
                expanded={expandedSet.has(node.id)}
                queryActive={deferredQuery.length > 0}
                dragging={dragging && dragIds.includes(selectionId)}
                hoverPosition={hoverTarget?.id === node.id ? hoverTarget.position : null}
                canDrop={hoverTarget?.id === node.id ? hoverCanDrop : true}
                mainIcon={getCachedMainIcon(node, isSelected)}
                extraIcons={getCachedItemIcons(node)}
                options={getCachedItemOptions(node)}
                menuOpen={menuOpenId === node.id}
                rightSlot={getCachedRightSlot(node)}
                onClick={handleRowClick}
                onDoubleClick={handleRowDoubleClick}
                onToggle={handleRowToggle}
                onPointerDown={handleRowPointerDown}
                onOptionSelect={handleOptionSelect}
                onMenuToggle={handleMenuToggle}
                registerRowRef={registerRowRef}
              />
            );
          })}
        </div>
        {showSkeletonState ? (
          <div
            className={['lu-tree-list-overlay', 'lu-tree-loading', isSearchPending ? 'is-searching' : ''].filter(Boolean).join(' ')}
            role="status"
            aria-live="polite"
            aria-label={skeletonLabel}
          >
            <div className="lu-tree-overlay-head">
              <span className="lu-tree-overlay-badge">
                <span className="lu-tree-loading-spinner" aria-hidden="true" />
                <span>{skeletonLabel}</span>
              </span>
            </div>
            <div className="lu-tree-overlay-content">
              <div className="lu-tree-skeleton-list">
                {Array.from({ length: effectiveSkeletonRows }).map((_, index) => (
                  <div
                    key={`skeleton-row-${index}`}
                    className="lu-tree-skeleton-row"
                    style={{ ['--lu-skeleton-offset' as string]: `${(index % 5) * 8}px` }}
                  >
                    <span className="lu-tree-skeleton-toggle" />
                    <span className="lu-tree-skeleton-icon" />
                    <span className="lu-tree-skeleton-label" />
                    <span className="lu-tree-skeleton-right" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
