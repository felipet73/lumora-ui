import { useDeferredValue, useEffect, useMemo, useState, useTransition } from 'react';
import type { ApuItem } from './types';

const SEARCH_DEBOUNCE_MS = 250;

export function useApuSearch(items: ApuItem[]) {
  const [searchText, setSearchText] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const deferredQuery = useDeferredValue(appliedQuery);
  const [isPending, startTransition] = useTransition();
  const [filteredIds, setFilteredIds] = useState<Set<string>>(new Set(items.map((item) => item.id)));

  const searchIndexById = useMemo(() => {
    const index = new Map<string, string>();
    for (const item of items) {
      const activeVersion = item.versions.find((version) => version.id === item.versionId);
      index.set(
        item.id,
        `${item.name} ${item.unit} ${activeVersion?.name ?? ''} ${activeVersion?.status ?? ''} ${
          item.localRefId ?? ''
        } ${(item.standardRefs ?? []).map((entry) => `${entry.system} ${entry.code}`).join(' ')}`.toLowerCase()
      );
    }
    return index;
  }, [items]);

  useEffect(() => {
    const timer = window.setTimeout(() => setAppliedQuery(searchText.trim().toLowerCase()), SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    startTransition(() => {
      if (!deferredQuery) {
        setFilteredIds(new Set(items.map((item) => item.id)));
        return;
      }
      const next = new Set<string>();
      for (const [id, searchText] of searchIndexById.entries()) {
        if (searchText.includes(deferredQuery)) {
          next.add(id);
        }
      }
      setFilteredIds(next);
    });
  }, [deferredQuery, items, searchIndexById]);

  return {
    searchText,
    setSearchText,
    appliedQuery,
    filteredIds,
    isSearching: isPending
  };
}
