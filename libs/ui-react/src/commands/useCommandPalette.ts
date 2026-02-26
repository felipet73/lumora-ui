import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Command, RankedCommand } from './types';

function scoreCommand(query: string, command: Command): number {
  if (!query) {
    return 1;
  }
  const normalizedQuery = query.trim().toLowerCase();
  const title = command.title.toLowerCase();
  const keywords = (command.keywords ?? []).join(' ').toLowerCase();
  const haystack = `${title} ${keywords}`.trim();

  if (!haystack) {
    return 0;
  }

  if (title === normalizedQuery) {
    return 300;
  }

  if (title.startsWith(normalizedQuery)) {
    return 220;
  }

  if (title.includes(normalizedQuery)) {
    return 180;
  }

  if (keywords.includes(normalizedQuery)) {
    return 140;
  }

  let sequenceScore = 0;
  let cursor = 0;
  for (const char of normalizedQuery) {
    const found = haystack.indexOf(char, cursor);
    if (found < 0) {
      return 0;
    }
    sequenceScore += 4;
    cursor = found + 1;
  }

  return sequenceScore;
}

export function useCommandPalette({
  commands,
  open,
  onOpenChange
}: {
  commands: Command[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const rankedCommands = useMemo<RankedCommand[]>(() => {
    return commands
      .map((command) => ({ ...command, score: scoreCommand(query, command) }))
      .filter((command) => command.score > 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  }, [commands, query]);

  const toggleOpen = useCallback(() => {
    setOpen(!isOpen);
  }, [isOpen, setOpen]);

  const moveSelection = useCallback(
    (direction: 1 | -1) => {
      if (rankedCommands.length === 0) {
        return;
      }
      setSelectedIndex((prev) => {
        const next = prev + direction;
        if (next < 0) {
          return rankedCommands.length - 1;
        }
        if (next >= rankedCommands.length) {
          return 0;
        }
        return next;
      });
    },
    [rankedCommands.length]
  );

  const executeSelected = useCallback(() => {
    const target = rankedCommands[selectedIndex];
    if (!target) {
      return;
    }
    target.run();
    setOpen(false);
  }, [rankedCommands, selectedIndex, setOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      const isK = event.key.toLowerCase() === 'k';
      if ((event.ctrlKey || event.metaKey) && isK) {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, setOpen]);

  useEffect(() => {
    const onGlobalOpen = (event: KeyboardEvent) => {
      const isK = event.key.toLowerCase() === 'k';
      if ((event.ctrlKey || event.metaKey) && isK) {
        event.preventDefault();
        toggleOpen();
      }
    };
    window.addEventListener('keydown', onGlobalOpen);
    return () => {
      window.removeEventListener('keydown', onGlobalOpen);
    };
  }, [toggleOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  return {
    open: isOpen,
    setOpen,
    query,
    setQuery,
    selectedIndex,
    setSelectedIndex,
    rankedCommands,
    moveSelection,
    executeSelected
  };
}
