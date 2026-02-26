import { useDeferredValue, useEffect, useMemo, useState, useTransition } from 'react';
import type { ClassificationFormat, ClassificationNode, ClassificationSearchResult } from './types';

function buildPath(nodeId: string, nodeById: Map<string, ClassificationNode>) {
  const path: string[] = [];
  let cursor = nodeById.get(nodeId);
  while (cursor) {
    path.unshift(cursor.name);
    cursor = cursor.parentId ? nodeById.get(cursor.parentId) : undefined;
  }
  return path;
}

export function useClassificationSearch(format: ClassificationFormat, debounceMs: number) {
  const [searchText, setSearchText] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const deferredQuery = useDeferredValue(appliedQuery);
  const [results, setResults] = useState<ClassificationSearchResult[]>([]);
  const [isPending, startTransition] = useTransition();

  const nodeById = useMemo(() => new Map(format.nodes.map((node) => [node.id, node])), [format.nodes]);
  const indexed = useMemo(() => {
    return format.nodes.map((node) => {
      const path = buildPath(node.id, nodeById);
      const searchable = `${node.code ?? ''} ${node.name} ${path.join(' ')} ${(node.tags ?? []).join(' ')} ${(node.aliases ?? []).join(' ')}`.toLowerCase();
      return { nodeId: node.id, searchable, path };
    });
  }, [format.nodes, nodeById]);

  useEffect(() => {
    const timer = window.setTimeout(() => setAppliedQuery(searchText.trim().toLowerCase()), debounceMs);
    return () => window.clearTimeout(timer);
  }, [debounceMs, searchText]);

  useEffect(() => {
    startTransition(() => {
      if (!deferredQuery) {
        setResults([]);
        return;
      }
      const next = indexed
        .map((entry) => {
          const idx = entry.searchable.indexOf(deferredQuery);
          if (idx < 0) {
            return null;
          }
          return {
            nodeId: entry.nodeId,
            score: idx,
            path: entry.path
          };
        })
        .filter(Boolean)
        .sort((a, b) => (a!.score - b!.score) || (a!.path.length - b!.path.length))
        .slice(0, 20) as ClassificationSearchResult[];
      setResults(next);
    });
  }, [deferredQuery, indexed]);

  return {
    searchText,
    setSearchText,
    appliedQuery,
    isSearching: isPending,
    results
  };
}
