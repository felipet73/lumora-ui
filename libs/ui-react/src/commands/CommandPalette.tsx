import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { UiIcon } from '../icons';
import { useCommandPalette } from './useCommandPalette';
import type { CommandPaletteProps } from './types';

export function CommandPalette({
  commands,
  open,
  onOpenChange,
  placeholder = 'Type a command or search...'
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { open: isOpen, setOpen, query, setQuery, selectedIndex, setSelectedIndex, rankedCommands, moveSelection, executeSelected } =
    useCommandPalette({
      commands,
      open,
      onOpenChange
    });

  const groupedResults = useMemo(() => {
    const groups = new Map<string, typeof rankedCommands>();
    rankedCommands.forEach((command) => {
      const key = command.group ?? 'General';
      groups.set(key, [...(groups.get(key) ?? []), command]);
    });
    return Array.from(groups.entries());
  }, [rankedCommands]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    inputRef.current?.focus();
  }, [isOpen]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="lu-command-overlay"
      onClick={() => {
        setOpen(false);
      }}
      aria-hidden="true"
    >
      <section
        className="lu-command-palette lu-card"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            moveSelection(1);
            return;
          }
          if (event.key === 'ArrowUp') {
            event.preventDefault();
            moveSelection(-1);
            return;
          }
          if (event.key === 'Enter') {
            event.preventDefault();
            executeSelected();
          }
        }}
      >
        <header className="lu-command-head">
          <span className="lu-command-search-icon" aria-hidden="true">
            <UiIcon icon="search" />
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="lu-command-input"
            placeholder={placeholder}
            aria-label="Command search"
          />
          <span className="lu-command-shortcut">Ctrl/⌘K</span>
        </header>
        <div className="lu-command-results" role="listbox" aria-label="Commands">
          {groupedResults.length === 0 ? (
            <div className="lu-command-empty">No commands found</div>
          ) : (
            groupedResults.map(([group, items]) => (
              <div key={group} className="lu-command-group">
                <div className="lu-command-group-title">{group}</div>
                <div className="lu-command-group-items">
                  {items.map((item) => {
                    const absoluteIndex = rankedCommands.findIndex((entry) => entry.id === item.id);
                    const isSelected = absoluteIndex === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={['lu-command-item', 'lu-focus', isSelected ? 'is-selected' : ''].filter(Boolean).join(' ')}
                        onMouseEnter={() => setSelectedIndex(absoluteIndex)}
                        onClick={() => {
                          item.run();
                          setOpen(false);
                        }}
                      >
                        <span className="lu-command-item-icon">
                          {item.icon ?? <UiIcon icon="create" />}
                        </span>
                        <span className="lu-command-item-main">
                          <span className="lu-command-item-title">{item.title}</span>
                          {item.subtitle ? <span className="lu-command-item-subtitle">{item.subtitle}</span> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>,
    document.body
  );
}
