import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { UiIcon } from '../icons';
import { Tooltip } from '../tooltip';
import type { FloatingGlassNavBarProps } from './types';
import { ProfileChip } from './ProfileChip';

type ProfileMenuItem = NonNullable<FloatingGlassNavBarProps['profileMenuItems']>[number];

export type ProfileMenuProps = {
  profile: FloatingGlassNavBarProps['profile'];
  items?: FloatingGlassNavBarProps['profileMenuItems'];
  onOpenChange?: (open: boolean) => void;
};

export function ProfileMenu({ profile, items = [], onOpenChange }: ProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const hasItems = items.length > 0;
  const safeIndex = useMemo(() => {
    if (items.length === 0) {
      return 0;
    }
    return Math.min(focusIndex, items.length - 1);
  }, [focusIndex, items.length]);

  const setOpenSafe = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpenSafe(false);
      }
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenSafe(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !hasItems) {
      return;
    }
    itemRefs.current[safeIndex]?.focus();
  }, [hasItems, open, safeIndex]);

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!hasItems) {
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setFocusIndex((prev) => (prev + 1) % items.length);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setFocusIndex((prev) => (prev - 1 + items.length) % items.length);
    }
  };

  return (
    <div className="lu-profile-menu-wrap" ref={containerRef} onKeyDown={handleMenuKeyDown}>
      <Tooltip content={profile.name}>
        <div>
          <ProfileChip
            name={profile.name}
            avatarUrl={profile.avatarUrl}
            status={profile.status}
            active={open}
            onOpenMenu={() => {
              profile.onOpenMenu();
              if (!hasItems) {
                return;
              }
              setOpenSafe(!open);
            }}
            ariaHasPopup={hasItems ? 'menu' : undefined}
            ariaExpanded={hasItems ? open : undefined}
          />
        </div>
      </Tooltip>
      {hasItems ? (
        <div className={['lu-profile-menu', open ? 'is-open' : ''].filter(Boolean).join(' ')} role="menu">
          {items.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
              type="button"
              role="menuitem"
              className={['lu-profile-menu-item', 'lu-focus', item.intent === 'danger' ? 'is-danger' : ''].filter(Boolean).join(' ')}
              disabled={item.disabled}
              onClick={() => {
                item.onClick();
                setOpenSafe(false);
              }}
            >
              {item.icon ? (
                <span className="lu-profile-menu-item-icon">
                  <UiIcon icon={item.icon} />
                </span>
              ) : null}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
