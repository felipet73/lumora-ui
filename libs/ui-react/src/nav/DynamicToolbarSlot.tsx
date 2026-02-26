import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { UiIcon } from '../icons';
import { Tooltip } from '../tooltip';
import { ToolbarStrip } from './ToolbarStrip';
import { getToolbarIconName } from './toolbar-icons';
import type { ToolbarAction, FloatingGlassNavBarProps } from './types';

export type DynamicToolbarSlotProps = {
  actions?: ToolbarAction[];
  groups?: FloatingGlassNavBarProps['toolbarGroups'];
};

export function DynamicToolbarSlot({ actions = [], groups = [] }: DynamicToolbarSlotProps) {
  const [openDropdown, setOpenDropdown] = useState<{
    id: string;
    items: Array<{ id: string; label: string; onClick: () => void }>;
    left: number;
    top: number;
    minWidth: number;
  } | null>(null);

  useEffect(() => {
    if (!openDropdown) {
      return;
    }

    const close = () => setOpenDropdown(null);
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('.lu-glass-dropdown-menu.is-floating') || target?.closest('.lu-glass-dropdown-trigger')) {
        return;
      }
      close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };
    const onResize = () => close();
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onResize, true);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onResize, true);
    };
  }, [openDropdown]);

  const handleDropdownToggle = (
    event: ReactMouseEvent<HTMLButtonElement>,
    action: Extract<ToolbarAction, { type: 'dropdown' }>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setOpenDropdown((prev) => {
      if (prev?.id === action.id) {
        return null;
      }
      const estimatedHeight = Math.min(action.items.length, 6) * 34 + 8;
      const canOpenDown = window.innerHeight - rect.bottom > estimatedHeight + 8;
      return {
        id: action.id,
        items: action.items,
        left: Math.max(8, rect.right - Math.max(rect.width, 132)),
        top: canOpenDown ? rect.bottom + 6 : Math.max(8, rect.top - estimatedHeight - 6),
        minWidth: Math.max(132, rect.width)
      };
    });
  };

  const normalizedGroups = groups.length > 0 ? groups : [{ id: 'default', actions }];
  const hasActions = normalizedGroups.some((group) => group.actions.length > 0);

  if (!hasActions) {
    return null;
  }

  return (
    <ToolbarStrip className="lu-glass-toolbar-strip">
      <div className="lu-glass-toolbar" role="toolbar" aria-label="Dynamic toolbar">
      {normalizedGroups.map((group, groupIndex) => (
        <div key={group.id} className="lu-glass-action-group">
        {group.actions.map((action) => {
        const fallbackIconName = getToolbarIconName(action.id, action.label);
        const resolvedIcon = action.icon ?? fallbackIconName;
        if (action.type === 'iconButton') {
          const button = (
            <button
              key={action.id}
              type="button"
              disabled={action.disabled}
              className={['lu-glass-action', 'lu-glass-chip', 'is-icon', `is-${action.intent ?? 'ghost'}`, 'lu-focus']
                .filter(Boolean)
                .join(' ')}
              onClick={action.onClick}
              aria-label={action.label}
            >
              <span className="lu-glass-action-icon">
                <UiIcon icon={resolvedIcon} />
              </span>
            </button>
          );
          return (
            <Tooltip key={action.id} content={action.label}>
              {button}
            </Tooltip>
          );
        }

        if (action.type === 'button') {
          return (
            <button
              key={action.id}
              disabled={action.disabled}
              type="button"
              className={['lu-glass-action', 'lu-glass-chip', `is-${action.intent ?? 'ghost'}`, 'lu-focus'].join(' ')}
              onClick={action.onClick}
            >
              {resolvedIcon ? (
                <span className="lu-glass-action-icon">
                  <UiIcon icon={resolvedIcon} />
                </span>
              ) : null}
              <span>{action.label}</span>
            </button>
          );
        }

        if (action.type === 'toggle') {
          return (
            <button
              key={action.id}
              type="button"
              className={['lu-glass-action', 'lu-glass-chip', action.value ? 'is-primary' : 'is-ghost', 'lu-focus'].join(' ')}
              aria-pressed={action.value}
              onClick={() => action.onChange(!action.value)}
            >
              {resolvedIcon ? (
                <span className="lu-glass-action-icon">
                  <UiIcon icon={resolvedIcon} />
                </span>
              ) : null}
              <span>{action.label}</span>
            </button>
          );
        }

        const isOpen = openDropdown?.id === action.id;
        return (
          <span className="lu-glass-dropdown-wrap" key={action.id}>
            <button
              type="button"
              className={['lu-glass-action', 'lu-glass-chip', 'is-ghost', 'lu-focus', 'lu-glass-dropdown-trigger'].join(' ')}
              aria-haspopup="menu"
              aria-expanded={isOpen}
              onClick={(event) => handleDropdownToggle(event, action)}
            >
              {resolvedIcon ? (
                <span className="lu-glass-action-icon">
                  <UiIcon icon={resolvedIcon} />
                </span>
              ) : null}
              <span>{action.label}</span>
              <UiIcon icon="chevron-down" size={13} />
            </button>
          </span>
        );
      })}
        {groupIndex < normalizedGroups.length - 1 ? <span className="lu-glass-divider-vert" aria-hidden="true" /> : null}
        </div>
      ))}
      </div>
      {openDropdown
        ? createPortal(
            <div
              className="lu-glass-dropdown-menu is-open is-floating"
              role="menu"
              style={{ left: `${openDropdown.left}px`, top: `${openDropdown.top}px`, minWidth: `${openDropdown.minWidth}px` }}
            >
              {openDropdown.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="lu-glass-dropdown-item lu-focus"
                  role="menuitem"
                  onClick={() => {
                    item.onClick();
                    setOpenDropdown(null);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>,
            document.body
          )
        : null}
    </ToolbarStrip>
  );
}
