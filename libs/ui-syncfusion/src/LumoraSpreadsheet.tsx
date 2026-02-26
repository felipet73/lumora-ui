import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';
import { useEffect, useRef } from 'react';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraSpreadsheetProps = LumoraSyncfusionBaseProps & {
  height?: number | string;
  width?: number | string;
  data?: Record<string, unknown>[];
  sheets?: unknown[];
  onCreated?: (api: unknown) => void;
};

function createDefaultSheets(data?: Record<string, unknown>[]): unknown[] {
  if (!data?.length) {
    return [{ name: 'Sheet1' }];
  }
  return [
    {
      name: 'Sheet1',
      ranges: [{ dataSource: data }]
    }
  ];
}

export function LumoraSpreadsheet({
  className,
  title = 'LumoraSpreadsheet',
  subtitle,
  style,
  id,
  variant = 'panel',
  height = '100%',
  width = '100%',
  data,
  sheets,
  onCreated
}: LumoraSpreadsheetProps) {
  initSyncfusion();
  const effectiveSheets = (sheets ?? createDefaultSheets(data)) as any;
  const normalizedHeight = typeof height === 'number' ? `${height}px` : String(height);
  const normalizedWidth = typeof width === 'number' ? `${width}px` : String(width);
  const spreadsheetMenuElRef = useRef<HTMLElement | null>(null);
  const debugEnabled =
    typeof window !== 'undefined' &&
    (window.location.search.includes('debugSpreadsheetContextMenu=1') ||
      (window as unknown as { __LUMORA_DEBUG_SPREADSHEET_MENU__?: boolean }).__LUMORA_DEBUG_SPREADSHEET_MENU__ === true);

  const debugLog = (phase: string, payload?: Record<string, unknown>) => {
    if (!debugEnabled || typeof window === 'undefined') return;
    const base = {
      hash: window.location.hash,
      scrollX: window.scrollX,
      scrollY: window.scrollY
    };
    // eslint-disable-next-line no-console
    console.debug('[LumoraSpreadsheet:context-menu]', phase, { ...base, ...(payload ?? {}) });
  };

  useEffect(() => {
    if (!debugEnabled || typeof window === 'undefined') return;
    const onHashChange = () => {
      debugLog('window:hashchange');
    };
    const onScroll = () => {
      debugLog('window:scroll');
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    debugLog('debug:enabled');
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, [debugEnabled]);

  return (
    <div
      id={id}
      style={style}
      className={wrapperShellClass(variant, className)}
    >
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <SpreadsheetComponent
          className="e-control e-spreadsheet lu-syncfusion-spreadsheet"
          height={normalizedHeight}
          width={normalizedWidth}
          sheets={effectiveSheets}
          contextMenuBeforeOpen={(args: unknown) => {
            const menu = (args as { element?: HTMLElement }).element ?? null;
            const beforeOpenArgs = args as {
              element?: HTMLElement;
              event?: Event;
              items?: Array<{ id?: string; text?: string; url?: string }>;
              cancel?: boolean;
            };
            debugLog('beforeOpen:start', {
              cancel: beforeOpenArgs.cancel,
              itemCount: beforeOpenArgs.items?.length,
              eventType: beforeOpenArgs.event?.type
            });
            if (menu) {
              menu.classList.add('lu-spreadsheet-contextmenu');
              spreadsheetMenuElRef.current = menu;
              const anchors = Array.from(menu.querySelectorAll('a.e-menu-url')) as HTMLAnchorElement[];
              debugLog('beforeOpen:anchors', {
                anchors: anchors.map((a) => ({
                  text: a.textContent?.trim(),
                  href: a.getAttribute('href')
                }))
              });
              anchors.forEach((anchor) => {
                const href = anchor.getAttribute('href');
                if (!href || href === '#') {
                  anchor.setAttribute('href', 'javascript:void(0)');
                }
              });
            }

            queueMicrotask(() => {
              const fallbackMenu = document.querySelector('.e-contextmenu-wrapper') as HTMLElement | null;
              fallbackMenu?.classList.add('lu-spreadsheet-contextmenu');
              const anchors = Array.from((fallbackMenu ?? document).querySelectorAll('.lu-spreadsheet-contextmenu a.e-menu-url, .e-contextmenu-wrapper.lu-spreadsheet-contextmenu a.e-menu-url')) as HTMLAnchorElement[];
              debugLog('beforeOpen:postMicrotask', {
                fallbackFound: Boolean(fallbackMenu),
                anchors: anchors.map((a) => ({
                  text: a.textContent?.trim(),
                  href: a.getAttribute('href')
                }))
              });
              anchors.forEach((anchor) => {
                const href = anchor.getAttribute('href');
                if (!href || href === '#') {
                  anchor.setAttribute('href', 'javascript:void(0)');
                }
              });
            });
          }}
          contextMenuBeforeClose={() => {
            debugLog('beforeClose');
            spreadsheetMenuElRef.current = null;
          }}
          contextMenuItemSelect={(args: unknown) => {
            const selectArgs = args as {
              event?: Event;
              cancel?: boolean;
              item?: { id?: string; text?: string; url?: string };
              element?: HTMLElement;
            };
            const event = selectArgs.event;
            const scrollX = typeof window !== 'undefined' ? window.scrollX : 0;
            const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
            debugLog('itemSelect:start', {
              cancel: selectArgs.cancel,
              itemId: selectArgs.item?.id,
              itemText: selectArgs.item?.text,
              itemUrl: selectArgs.item?.url,
              eventType: event?.type
            });
            event?.preventDefault?.();
            if (typeof window !== 'undefined') {
              queueMicrotask(() => {
                if (window.location.hash) {
                  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
                }
                if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
                  window.scrollTo(scrollX, scrollY);
                }
                debugLog('itemSelect:postMicrotask', {
                  restoredScrollX: scrollX,
                  restoredScrollY: scrollY
                });
              });
              setTimeout(() => {
                debugLog('itemSelect:afterTimeout');
              }, 0);
              requestAnimationFrame(() => {
                debugLog('itemSelect:raf1');
                requestAnimationFrame(() => debugLog('itemSelect:raf2'));
              });
            }
          }}
          created={(args: unknown) => onCreated?.(args)}
        />
      </div>
    </div>
  );
}
