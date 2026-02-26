import { DynamicToolbarSlot } from './DynamicToolbarSlot';
import { CollaboratorsAvatars } from './CollaboratorsAvatars';
import { GlassSearch } from './GlassSearch';
import { LumoraBreadcrumbs } from './LumoraBreadcrumbs';
import { ProfileMenu } from './ProfileMenu';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FloatingGlassNavBarProps } from './types';

export function FloatingGlassNavBar({
  breadcrumbs,
  tabs = [],
  activeTabId,
  onTabChange,
  toolbarActions = [],
  toolbarGroups = [],
  onSearch,
  searchPlaceholder = 'Search by name, class, or ID...',
  collaborators = [],
  profile,
  profileMenuItems = [],
  onProfileMenuOpenChange,
  rightSlot,
  position = 'top',
  className = ''
}: FloatingGlassNavBarProps) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [internalTabId, setInternalTabId] = useState<string>(tabs[0]?.id ?? '');
  const [pillStyle, setPillStyle] = useState<{ transform: string; width: number; height: number; opacity: number }>({
    transform: 'translateX(0px)',
    width: 0,
    height: 0,
    opacity: 0
  });

  const currentTabId = activeTabId ?? internalTabId;
  const hasTabs = tabs.length > 0;

  useLayoutEffect(() => {
    if (!hasTabs) {
      setPillStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    const fallbackId = tabs[0]?.id;
    const resolvedId = currentTabId || fallbackId;
    if (!resolvedId) {
      return;
    }
    const element = tabRefs.current[resolvedId];
    if (!element) {
      return;
    }
    setPillStyle({
      transform: `translateX(${element.offsetLeft}px)`,
      width: element.offsetWidth,
      height: element.offsetHeight,
      opacity: 1
    });
  }, [currentTabId, hasTabs, tabs]);

  useEffect(() => {
    if (!hasTabs || activeTabId || internalTabId) {
      return;
    }
    setInternalTabId(tabs[0]?.id ?? '');
  }, [activeTabId, hasTabs, internalTabId, tabs]);

  return (
    <header className={['lu-glass-bar', `is-${position}`, className].filter(Boolean).join(' ')}>
      <div className="lu-glass-top">
        <LumoraBreadcrumbs items={breadcrumbs} />
      </div>

      <div className="lu-glass-bottom">
        <div className="lu-glass-main">
          {hasTabs ? (
            <div className="lu-glass-tabs" role="tablist" aria-label="Navigation tabs">
              <span
                className="lu-glass-tabs-pill"
                style={{
                  transform: pillStyle.transform,
                  width: `${pillStyle.width}px`,
                  height: `${pillStyle.height}px`,
                  opacity: pillStyle.opacity
                }}
                aria-hidden="true"
              />
              {tabs.map((tab) => {
                const isActive = tab.id === currentTabId;
                return (
                  <button
                    key={tab.id}
                    ref={(element) => {
                      tabRefs.current[tab.id] = element;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={['lu-glass-tab', 'lu-focus', isActive ? 'is-active' : ''].filter(Boolean).join(' ')}
                    onClick={() => {
                      if (!activeTabId) {
                        setInternalTabId(tab.id);
                      }
                      onTabChange?.(tab.id);
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : null}
          {hasTabs && toolbarActions.length > 0 ? <span className="lu-glass-divider" aria-hidden="true" /> : null}
          <DynamicToolbarSlot actions={toolbarActions} groups={toolbarGroups} />
        </div>

        <div className="lu-glass-side">
          <GlassSearch onSearch={onSearch} placeholder={searchPlaceholder} />
          <span className="lu-glass-divider" aria-hidden="true" />
          <CollaboratorsAvatars collaborators={collaborators} />
          <span className="lu-glass-divider" aria-hidden="true" />
          {rightSlot ? <div className="lu-glass-right-slot">{rightSlot}</div> : null}
          <ProfileMenu profile={profile} items={profileMenuItems} onOpenChange={onProfileMenuOpenChange} />
        </div>
      </div>
    </header>
  );
}
