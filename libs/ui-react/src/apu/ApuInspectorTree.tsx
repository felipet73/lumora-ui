import { useEffect, useMemo, useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { SearchInput } from '../search-input';
import { ApuExpanded } from './ApuExpanded';
import { ApuRow } from './ApuRow';
import { ECUADOR_LOCAL_CLASSIFICATION_SEED, STANDARD_CLASSIFICATION_SEED } from './classification-seeds';
import type {
  ApuInspectorTreeProps,
  ApuItem,
  ClassificationView,
  ExpandedApuData,
  LocalNode,
  StandardNode
} from './types';
import { useApuSearch } from './useApuSearch';

const ROW_HEIGHT = 86;
const EXPANDED_HEIGHT = 360;

type VirtualRow =
  | {
      id: string;
      type: 'apu';
      apuId: string;
    }
  | {
      id: string;
      type: 'expanded';
      apuId: string;
    };

function toState(items: ApuItem[]) {
  return new Map(items.map((item) => [item.id, item]));
}

function getPathSet<T extends { id: string; parentId?: string }>(nodes: T[], rootId?: string) {
  if (!rootId) {
    return new Set<string>();
  }
  const byParent = new Map<string, string[]>();
  for (const node of nodes) {
    if (!node.parentId) {
      continue;
    }
    const current = byParent.get(node.parentId) ?? [];
    current.push(node.id);
    byParent.set(node.parentId, current);
  }
  const ids = new Set<string>();
  const stack = [rootId];
  while (stack.length) {
    const current = stack.pop();
    if (!current || ids.has(current)) {
      continue;
    }
    ids.add(current);
    const children = byParent.get(current);
    if (children) {
      stack.push(...children);
    }
  }
  return ids;
}

function toLocalLabel(node: LocalNode, parentById: Map<string, LocalNode>) {
  let depth = 0;
  let cursor = node.parentId ? parentById.get(node.parentId) : undefined;
  while (cursor) {
    depth += 1;
    cursor = cursor.parentId ? parentById.get(cursor.parentId) : undefined;
  }
  return `${'  '.repeat(depth)}${node.name}`;
}

function toStandardLabel(node: StandardNode, parentById: Map<string, StandardNode>) {
  let depth = 0;
  let cursor = node.parentId ? parentById.get(node.parentId) : undefined;
  while (cursor) {
    depth += 1;
    cursor = cursor.parentId ? parentById.get(cursor.parentId) : undefined;
  }
  const name = node.name_es ?? node.name_en;
  return `${'  '.repeat(depth)}${node.code} - ${name}`;
}

export function ApuInspectorTree({
  items,
  country = 'Ecuador',
  region = 'Sierra',
  currency = 'USD',
  countryContext,
  sourceMode = 'catalog',
  onSourceModeChange,
  classificationView,
  onClassificationViewChange,
  standardNodes = STANDARD_CLASSIFICATION_SEED,
  localNodes = ECUADOR_LOCAL_CLASSIFICATION_SEED,
  expandedApuIds,
  onExpandedApuIdsChange,
  onAddToBudget,
  onCreateApu,
  onDuplicateApu,
  onVersionApu,
  className,
  style
}: ApuInspectorTreeProps) {
  const [itemsMap, setItemsMap] = useState<Map<string, ApuItem>>(() => toState(items));
  const [internalExpanded, setInternalExpanded] = useState<Set<string>>(new Set(expandedApuIds ?? []));
  const [activeMode, setActiveMode] = useState(sourceMode);
  const [selectedApuId, setSelectedApuId] = useState<string | null>(null);
  const [internalClassificationView, setInternalClassificationView] = useState<ClassificationView>(
    classificationView ?? 'local'
  );
  const [selectedStandardCode, setSelectedStandardCode] = useState<string>('');
  const [selectedLocalNodeId, setSelectedLocalNodeId] = useState<string>('');
  const [classificationNotice, setClassificationNotice] = useState<string>('');
  const search = useApuSearch(Array.from(itemsMap.values()));

  useEffect(() => {
    setItemsMap(toState(items));
  }, [items]);

  useEffect(() => {
    setActiveMode(sourceMode);
  }, [sourceMode]);

  useEffect(() => {
    if (expandedApuIds) {
      setInternalExpanded(new Set(expandedApuIds));
    }
  }, [expandedApuIds]);

  useEffect(() => {
    if (classificationView) {
      setInternalClassificationView(classificationView);
    }
  }, [classificationView]);

  const standardByCode = useMemo(() => new Map(standardNodes.map((node) => [node.code, node])), [standardNodes]);
  const standardById = useMemo(() => new Map(standardNodes.map((node) => [node.id, node])), [standardNodes]);
  const localById = useMemo(() => new Map(localNodes.map((node) => [node.id, node])), [localNodes]);

  useEffect(() => {
    if (!selectedStandardCode && standardNodes[0]) {
      setSelectedStandardCode(standardNodes[0].code);
    }
    if (!selectedLocalNodeId && localNodes[0]) {
      setSelectedLocalNodeId(localNodes[0].id);
    }
  }, [localNodes, selectedLocalNodeId, selectedStandardCode, standardNodes]);

  const activeClassificationView = classificationView ?? internalClassificationView;
  const selectedStandardNode = selectedStandardCode ? standardByCode.get(selectedStandardCode) : undefined;
  const selectedLocalNode = selectedLocalNodeId ? localById.get(selectedLocalNodeId) : undefined;
  const standardSelectionSet = useMemo(() => {
    const selectedNode = standardNodes.find((node) => node.code === selectedStandardCode);
    return getPathSet(standardNodes, selectedNode?.id);
  }, [selectedStandardCode, standardNodes]);
  const localSelectionSet = useMemo(() => getPathSet(localNodes, selectedLocalNodeId), [localNodes, selectedLocalNodeId]);

  const expandedSet = expandedApuIds ? new Set(expandedApuIds) : internalExpanded;
  const filteredItems = useMemo(() => {
    if (!search.appliedQuery) {
      return Array.from(itemsMap.values()).filter((item) => {
        if (activeClassificationView === 'standard') {
          if (!selectedStandardCode) {
            return true;
          }
          return (item.standardRefs ?? []).some((ref) =>
            ref.system === 'MasterFormat' ? standardSelectionSet.has(standardByCode.get(ref.code)?.id ?? '') : false
          );
        }
        if (!selectedLocalNodeId) {
          return true;
        }
        return item.localRefId ? localSelectionSet.has(item.localRefId) : false;
      });
    }
    return Array.from(itemsMap.values()).filter((item) => {
      if (!search.filteredIds.has(item.id)) {
        return false;
      }
      if (activeClassificationView === 'standard') {
        if (!selectedStandardCode) {
          return true;
        }
        return (item.standardRefs ?? []).some((ref) =>
          ref.system === 'MasterFormat' ? standardSelectionSet.has(standardByCode.get(ref.code)?.id ?? '') : false
        );
      }
      if (!selectedLocalNodeId) {
        return true;
      }
      return item.localRefId ? localSelectionSet.has(item.localRefId) : false;
    });
  }, [
    activeClassificationView,
    itemsMap,
    localSelectionSet,
    search.appliedQuery,
    search.filteredIds,
    selectedLocalNodeId,
    selectedStandardCode,
    standardByCode,
    standardSelectionSet
  ]);

  useEffect(() => {
    if (!selectedApuId) {
      return;
    }
    const selected = itemsMap.get(selectedApuId);
    if (!selected) {
      return;
    }
    if (activeClassificationView === 'local') {
      if (selected.localRefId) {
        setSelectedLocalNodeId(selected.localRefId);
        setClassificationNotice('');
        return;
      }
      const standardRef = selected.standardRefs?.[0];
      if (standardRef) {
        setSelectedStandardCode(standardRef.code);
        setInternalClassificationView('standard');
        onClassificationViewChange?.('standard');
        setClassificationNotice('Showing standard classification (local mapping unavailable).');
      }
      return;
    }
    const standardRef = selected.standardRefs?.[0];
    if (standardRef) {
      setSelectedStandardCode(standardRef.code);
      setClassificationNotice('');
    }
  }, [activeClassificationView, itemsMap, onClassificationViewChange, selectedApuId]);

  const rows = useMemo(() => {
    const next: VirtualRow[] = [];
    for (const item of filteredItems) {
      next.push({ id: `apu-${item.id}`, type: 'apu', apuId: item.id });
      if (expandedSet.has(item.id)) {
        next.push({ id: `exp-${item.id}`, type: 'expanded', apuId: item.id });
      }
    }
    return next;
  }, [expandedSet, filteredItems]);

  const listRef = useRef<HTMLDivElement | null>(null);
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => listRef.current,
    estimateSize: (index) => (rows[index]?.type === 'expanded' ? EXPANDED_HEIGHT : ROW_HEIGHT),
    overscan: 8
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const totalSize = rowVirtualizer.getTotalSize();

  const emitExpanded = (next: Set<string>) => {
    if (!expandedApuIds) {
      setInternalExpanded(next);
    }
    onExpandedApuIdsChange?.(Array.from(next));
  };

  const handleToggleApu = (apuId: string) => {
    const next = new Set(expandedSet);
    if (next.has(apuId)) {
      next.delete(apuId);
    } else {
      next.add(apuId);
    }
    emitExpanded(next);
  };

  const updateApuVersion = (apuId: string, versionId: string) => {
    setItemsMap((prev) => {
      const next = new Map(prev);
      const target = next.get(apuId);
      if (!target) {
        return prev;
      }
      const version = target.versions.find((entry) => entry.id === versionId);
      next.set(apuId, {
        ...target,
        versionId,
        pu: version?.pu ?? target.pu
      });
      return next;
    });
  };

  const updateExpandedData = (apuId: string, expandedData: ExpandedApuData) => {
    setItemsMap((prev) => {
      const next = new Map(prev);
      const target = next.get(apuId);
      if (!target) {
        return prev;
      }
      next.set(apuId, {
        ...target,
        expanded: expandedData
      });
      return next;
    });
  };

  const firstVisibleApuId = filteredItems[0]?.id;

  return (
    <section className={['lu-apu-inspector', 'lu-card', className ?? ''].filter(Boolean).join(' ')} style={style}>
      <header className="lu-apu-head">
        <div className="lu-apu-head-top">
          <SearchInput
            value={search.searchText}
            onChange={(event) => search.setSearchText(event.target.value)}
            placeholder="Search APUs, unit, version..."
            aria-label="Search APUs"
          />
          <select
            className="lu-input-base lu-focus"
            value={activeMode}
            onChange={(event) => {
              const nextMode = event.target.value as 'catalog' | 'budget' | 'resources';
              setActiveMode(nextMode);
              onSourceModeChange?.(nextMode);
            }}
          >
            <option value="catalog">Catalog</option>
            <option value="budget">Current budget</option>
            <option value="resources">Resources</option>
          </select>
        </div>
        <div className="lu-apu-head-classification">
          <div className="lu-apu-view-toggle">
            <button
              type="button"
              className={['lu-button-base', 'lu-focus', 'lu-apu-mini-btn', activeClassificationView === 'standard' ? 'is-active' : '']
                .filter(Boolean)
                .join(' ')}
              onClick={() => {
                setInternalClassificationView('standard');
                onClassificationViewChange?.('standard');
              }}
            >
              Standard
            </button>
            <button
              type="button"
              className={['lu-button-base', 'lu-focus', 'lu-apu-mini-btn', activeClassificationView === 'local' ? 'is-active' : '']
                .filter(Boolean)
                .join(' ')}
              onClick={() => {
                setInternalClassificationView('local');
                onClassificationViewChange?.('local');
              }}
            >
              Local ({countryContext?.countryCode ?? 'EC'})
            </button>
          </div>
          {activeClassificationView === 'standard' ? (
            <select
              className="lu-input-base lu-focus lu-apu-classification-select"
              value={selectedStandardCode}
              onChange={(event) => setSelectedStandardCode(event.target.value)}
            >
              {standardNodes.map((node) => (
                <option key={node.id} value={node.code}>
                  {toStandardLabel(node, standardById)}
                </option>
              ))}
            </select>
          ) : (
            <select
              className="lu-input-base lu-focus lu-apu-classification-select"
              value={selectedLocalNodeId}
              onChange={(event) => setSelectedLocalNodeId(event.target.value)}
            >
              {localNodes.map((node) => (
                <option key={node.id} value={node.id}>
                  {toLocalLabel(node, localById)}
                </option>
              ))}
            </select>
          )}
          {activeClassificationView === 'local' && selectedLocalNode?.mapsTo?.length ? (
            <div className="lu-apu-mapped">
              <span className="lu-apu-mapped-label">Mapped to:</span>
              {selectedLocalNode.mapsTo.map((mapping) => (
                <span className="lu-tag" key={`${selectedLocalNode.id}-${mapping.system}-${mapping.code}`}>
                  {mapping.system} {mapping.code}
                </span>
              ))}
            </div>
          ) : null}
          {classificationNotice ? <div className="lu-apu-notice">{classificationNotice}</div> : null}
        </div>
        <div className="lu-apu-head-bottom">
          <div className="lu-apu-context">
            <span className="lu-tag">{countryContext?.countryCode ?? country}</span>
            <span className="lu-tag">{region}</span>
            <span className="lu-tag">{countryContext?.currency ?? currency}</span>
            <span className="lu-tag">{countryContext?.unitSystem ?? 'Metric'}</span>
          </div>
          <div className="lu-apu-actions">
            <button type="button" className="lu-button-base lu-focus lu-apu-mini-btn" onClick={() => onCreateApu?.()}>
              + APU
            </button>
            <button
              type="button"
              className="lu-button-base lu-focus lu-apu-mini-btn"
              disabled={!firstVisibleApuId}
              onClick={() => firstVisibleApuId && onDuplicateApu?.(firstVisibleApuId)}
            >
              Duplicate
            </button>
            <button
              type="button"
              className="lu-button-base lu-focus lu-apu-mini-btn"
              disabled={!firstVisibleApuId}
              onClick={() => firstVisibleApuId && onVersionApu?.(firstVisibleApuId)}
            >
              Version
            </button>
          </div>
        </div>
      </header>

      <div className="lu-apu-list" ref={listRef}>
        <div className="lu-apu-list-inner" style={{ height: `${totalSize}px` }}>
          {virtualItems.map((virtualItem) => {
            const row = rows[virtualItem.index];
            const apu = itemsMap.get(row.apuId);
            if (!apu) {
              return null;
            }
            return (
              <div
                key={row.id}
                className="lu-apu-virtual-row"
                style={{ transform: `translateY(${virtualItem.start}px)` }}
              >
                {row.type === 'apu' ? (
                  <ApuRow
                    apu={apu}
                    selected={selectedApuId === apu.id}
                    expanded={expandedSet.has(apu.id)}
                    onToggle={handleToggleApu}
                    onSelect={setSelectedApuId}
                    onVersionChange={updateApuVersion}
                    onAddToBudget={onAddToBudget}
                  />
                ) : (
                  <ApuExpanded apu={apu} data={apu.expanded} onChange={(next) => updateExpandedData(apu.id, next)} />
                )}
              </div>
            );
          })}
        </div>
        {search.isSearching ? (
          <div className="lu-apu-searching">
            <span className="lu-tree-loading-spinner" aria-hidden="true" />
            <span>Searching...</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
