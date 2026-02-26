import { useEffect, useMemo, useRef, useState } from 'react';
import { SearchInput } from '../search-input';
import { UiIcon, getClassificationIconName } from '../icons';
import type { ClassificationFormat, ClassificationNode, ClassificationTreeDropdownProps, ClassificationValue } from './types';
import { useClassificationSearch } from './useClassificationSearch';

type VisibleNode = {
  node: ClassificationNode;
  depth: number;
};

function defaultPathResolver(nodeId: string, format: ClassificationFormat) {
  const byId = new Map(format.nodes.map((node) => [node.id, node]));
  const path: string[] = [];
  let cursor = byId.get(nodeId);
  while (cursor) {
    path.unshift(cursor.name);
    cursor = cursor.parentId ? byId.get(cursor.parentId) : undefined;
  }
  return path;
}

function normalizeValue(value: ClassificationValue | null | undefined) {
  if (!value) {
    return { formatId: '', nodeId: '' };
  }
  if ('nodeId' in value && typeof value.nodeId === 'string') {
    return { formatId: value.formatId, nodeId: value.nodeId };
  }
  return { formatId: value.formatId, nodeId: '' };
}

function getChildrenById(nodes: ClassificationNode[]) {
  const map = new Map<string, string[]>();
  for (const node of nodes) {
    if (!node.parentId) {
      continue;
    }
    const children = map.get(node.parentId) ?? [];
    children.push(node.id);
    map.set(node.parentId, children);
  }
  return map;
}

function getVisibleNodes(format: ClassificationFormat, expanded: Set<string>) {
  const byId = new Map(format.nodes.map((node) => [node.id, node]));
  const childrenById = getChildrenById(format.nodes);
  const roots = format.nodes.filter((node) => !node.parentId);
  const out: VisibleNode[] = [];

  const walk = (node: ClassificationNode, depth: number) => {
    out.push({ node, depth });
    const hasChildren = (childrenById.get(node.id)?.length ?? 0) > 0;
    if (!hasChildren || !expanded.has(node.id)) {
      return;
    }
    for (const childId of childrenById.get(node.id) ?? []) {
      const child = byId.get(childId);
      if (child) {
        walk(child, depth + 1);
      }
    }
  };

  for (const root of roots) {
    walk(root, 0);
  }
  return out;
}

function getParentPathIds(nodeId: string, byId: Map<string, ClassificationNode>) {
  const path: string[] = [];
  let cursor = byId.get(nodeId);
  while (cursor?.parentId) {
    path.unshift(cursor.parentId);
    cursor = byId.get(cursor.parentId);
  }
  return path;
}

function resolvePathForMemo(
  nodeId: string,
  getNodePath: ClassificationTreeDropdownProps['getNodePath'],
  format?: ClassificationFormat
) {
  if (!format) {
    return [] as string[];
  }
  return getNodePath ? getNodePath(nodeId, format) : defaultPathResolver(nodeId, format);
}

export function ClassificationTreeDropdown({
  formats,
  activeFormatId,
  onFormatChange,
  value,
  onChange,
  getNodePath,
  searchEnabled = true,
  debounceMs = 250,
  className,
  style,
  placeholder = 'Select classification...'
}: ClassificationTreeDropdownProps) {
  const [open, setOpen] = useState(false);
  const [internalFormatId, setInternalFormatId] = useState(activeFormatId ?? formats[0]?.id ?? '');
  const [internalValue, setInternalValue] = useState(() => normalizeValue(value));
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeFormatId) {
      setInternalFormatId(activeFormatId);
    }
  }, [activeFormatId]);

  useEffect(() => {
    if (value) {
      setInternalValue(normalizeValue(value));
    }
  }, [value]);

  const formatId = activeFormatId ?? internalFormatId;
  const activeFormat = useMemo(
    () => formats.find((entry) => entry.id === formatId) ?? formats[0],
    [formatId, formats]
  );

  useEffect(() => {
    if (!activeFormat) {
      return;
    }
    const invalid = activeFormat.nodes.find((node) => node.level > 5);
    if (invalid) {
      console.warn('[Lumora] Classification node level > 5 detected and ignored:', invalid.id);
    }
  }, [activeFormat]);

  const sanitizedNodes = useMemo(() => activeFormat?.nodes.filter((node) => node.level <= 5) ?? [], [activeFormat]);
  const sanitizedFormat = useMemo(
    () => (activeFormat ? { ...activeFormat, nodes: sanitizedNodes } : undefined),
    [activeFormat, sanitizedNodes]
  );

  const search = useClassificationSearch(
    sanitizedFormat ?? { id: '', label: '', type: 'standard', nodes: [] },
    debounceMs
  );

  const nodeById = useMemo(() => new Map(sanitizedNodes.map((node) => [node.id, node])), [sanitizedNodes]);
  const visible = useMemo(() => {
    if (!sanitizedFormat) {
      return [] as VisibleNode[];
    }
    return getVisibleNodes(sanitizedFormat, expandedIds);
  }, [expandedIds, sanitizedFormat]);

  const selectedNodeId = value ? normalizeValue(value).nodeId : internalValue.nodeId;
  const selectedNode = selectedNodeId ? nodeById.get(selectedNodeId) : undefined;
  const selectedPath = useMemo(() => {
    if (!selectedNodeId) {
      return [] as string[];
    }
    return resolvePathForMemo(selectedNodeId, getNodePath, sanitizedFormat);
  }, [getNodePath, sanitizedFormat, selectedNodeId]);
  const selectedLabel = selectedNode ? `${selectedNode.code ? `${selectedNode.code} - ` : ''}${selectedNode.name}` : placeholder;
  const selectedBreadcrumb = selectedPath.join(' / ');

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current || wrapperRef.current.contains(event.target as Node)) {
        return;
      }
      setOpen(false);
    };
    if (open) {
      window.addEventListener('pointerdown', onPointerDown);
    }
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const emitChange = (next: ClassificationValue) => {
    if (!value) {
      setInternalValue(normalizeValue(next));
    }
    onChange?.(next);
  };

  const selectNode = (node: ClassificationNode) => {
    const nextValue: ClassificationValue = node.code
      ? { formatId: sanitizedFormat?.id ?? '', system: sanitizedFormat?.id ?? '', code: node.code, nodeId: node.id }
      : { formatId: sanitizedFormat?.id ?? '', nodeId: node.id };
    emitChange(nextValue);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className={['lu-classification', className ?? ''].filter(Boolean).join(' ')} style={style}>
      <button type="button" className="lu-button-base lu-focus lu-classification-trigger" onClick={() => setOpen((prev) => !prev)}>
        <span className="lu-classification-trigger-text" title={selectedLabel}>
          {selectedLabel}
        </span>
        {selectedBreadcrumb ? (
          <span className="lu-classification-trigger-breadcrumb" title={selectedBreadcrumb}>
            {selectedBreadcrumb}
          </span>
        ) : null}
        <UiIcon icon="chevron-down" size="sm" className={open ? 'is-selected' : undefined} />
      </button>

      {open ? (
        <div className="lu-classification-popup lu-card">
          <div className="lu-classification-head">
            <select
              className="lu-input-base lu-focus lu-classification-format-select"
              value={sanitizedFormat?.id ?? ''}
              onChange={(event) => {
                const next = event.target.value;
                if (!activeFormatId) {
                  setInternalFormatId(next);
                }
                onFormatChange?.(next);
                setExpandedIds(new Set());
              }}
            >
              {formats.map((format) => (
                <option key={format.id} value={format.id}>
                  {format.label} {format.type === 'custom' ? '(Custom)' : '(Standard)'}
                </option>
              ))}
            </select>
            {searchEnabled ? (
              <SearchInput
                value={search.searchText}
                onChange={(event) => search.setSearchText(event.target.value)}
                placeholder="Search code, name or tags..."
                aria-label="Search classification"
              />
            ) : null}
          </div>

          {search.appliedQuery ? (
            <div className="lu-classification-results">
              {search.results.map((result) => {
                const node = nodeById.get(result.nodeId);
                if (!node) {
                  return null;
                }
                return (
                  <button
                    key={result.nodeId}
                    type="button"
                    className="lu-classification-result lu-focus"
                    onClick={() => {
                      const parentPathIds = getParentPathIds(result.nodeId, nodeById);
                      setExpandedIds(new Set(parentPathIds));
                      selectNode(node);
                    }}
                  >
                    <span className="lu-classification-result-main">
                      <UiIcon icon={getClassificationIconName(Boolean(node.hasChildren), false)} size="sm" />
                      {node.code ? <strong>{node.code}</strong> : null} {node.name}
                    </span>
                    <span className="lu-classification-result-path">{result.path.join(' / ')}</span>
                  </button>
                );
              })}
              {search.isSearching ? <div className="lu-classification-searching">Searching...</div> : null}
            </div>
          ) : null}

          <div className="lu-classification-tree" role="tree" aria-label="Classification tree">
            {visible.map(({ node, depth }) => {
              const hasChildren = node.hasChildren ?? sanitizedNodes.some((entry) => entry.parentId === node.id);
              const selected = selectedNodeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  role="treeitem"
                  aria-expanded={hasChildren ? expandedIds.has(node.id) : undefined}
                  className={['lu-classification-node', selected ? 'is-selected' : ''].filter(Boolean).join(' ')}
                  style={{ paddingInlineStart: `${10 + depth * 14}px` }}
                  onClick={() => selectNode(node)}
                >
                  <span
                    className="lu-classification-node-toggle"
                    onClick={(event) => {
                      if (!hasChildren) {
                        return;
                      }
                      event.preventDefault();
                      event.stopPropagation();
                      setExpandedIds((prev) => {
                        const next = new Set(prev);
                        if (next.has(node.id)) {
                          next.delete(node.id);
                        } else {
                          next.add(node.id);
                        }
                        return next;
                      });
                    }}
                  >
                    {hasChildren ? (expandedIds.has(node.id) ? 'v' : '>') : ' '}
                  </span>
                  <UiIcon
                    icon={getClassificationIconName(hasChildren, expandedIds.has(node.id))}
                    size="sm"
                    className={selected ? 'is-selected' : undefined}
                  />
                  <span className="lu-classification-node-label" title={node.name}>
                    {node.code ? <span className="lu-classification-node-code">{node.code}</span> : null}
                    <span>{node.name}</span>
                  </span>
                  {sanitizedFormat?.type === 'custom' && node.mapsTo?.length ? <span className="lu-tag">mapped</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
