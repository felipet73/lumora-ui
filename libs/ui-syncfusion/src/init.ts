import { ensureSyncfusionLicenseRegistered } from './license';
import { initSyncfusionStyles } from './syncfusion-theme';

let initialized = false;
let menuHashPatchInstalled = false;
let menuOpenScrollPatchInstalled = false;

function patchSyncfusionMenuHashNavigation() {
  if (menuHashPatchInstalled || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const neutralizeMenuAnchors = (root: ParentNode) => {
    const anchors = Array.from(
      root.querySelectorAll?.(
        '.e-contextmenu-wrapper a.e-menu-url, .e-menu-parent a.e-menu-url, .e-dropdown-popup a.e-menu-url, .e-ribbon-popup a.e-menu-url'
      ) ?? []
    ) as HTMLAnchorElement[];

    anchors.forEach((anchor) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') {
        anchor.setAttribute('href', 'javascript:void(0)');
      }
    });
  };

  neutralizeMenuAnchors(document);

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of Array.from(mutation.addedNodes)) {
        if (!(node instanceof HTMLElement)) continue;
        neutralizeMenuAnchors(node);
        if (
          node.matches?.('.e-contextmenu-wrapper, .e-menu-parent, .e-dropdown-popup, .e-ribbon-popup')
        ) {
          neutralizeMenuAnchors(node);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  const onClickCapture = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    const anchor = target.closest('a.e-menu-url') as HTMLAnchorElement | null;
    if (!anchor) return;
    const inSyncfusionMenu = Boolean(
      anchor.closest('.e-contextmenu-wrapper, .e-menu-parent, .e-dropdown-popup, .e-ribbon-popup')
    );
    if (!inSyncfusionMenu) return;

    const href = anchor.getAttribute('href');
    if (href && href !== '#' && !href.toLowerCase().startsWith('javascript:')) {
      return;
    }

    const sx = window.scrollX;
    const sy = window.scrollY;
    event.preventDefault();

    queueMicrotask(() => {
      if (window.location.hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      }
      if (window.scrollX !== sx || window.scrollY !== sy) {
        window.scrollTo(sx, sy);
      }
    });
  };

  document.addEventListener('click', onClickCapture, true);
  menuHashPatchInstalled = true;
}

function patchSyncfusionContextMenuOpenScrollJump() {
  if (menuOpenScrollPatchInstalled || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  let pendingContextMenuScroll: { x: number; y: number } | null = null;

  const isSyncfusionHost = (target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) return false;
    return Boolean(target.closest('.e-spreadsheet, .e-gantt, .e-treegrid, .e-grid, .e-schedule'));
  };

  document.addEventListener(
    'contextmenu',
    (event) => {
      if (!isSyncfusionHost(event.target)) return;
      pendingContextMenuScroll = { x: window.scrollX, y: window.scrollY };
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!pendingContextMenuScroll) return;
          const menuOpen = document.querySelector('.e-contextmenu-wrapper') as HTMLElement | null;
          if (!menuOpen) return;
          const { x, y } = pendingContextMenuScroll;
          if (window.scrollX !== x || window.scrollY !== y) {
            window.scrollTo(x, y);
          }
          pendingContextMenuScroll = null;
        });
      });
    },
    true
  );

  menuOpenScrollPatchInstalled = true;
}

export function initSyncfusion(options?: { licenseKey?: string }) {
  if (initialized) {
    return;
  }
  ensureSyncfusionLicenseRegistered(options?.licenseKey);
  initSyncfusionStyles();
  patchSyncfusionMenuHashNavigation();
  patchSyncfusionContextMenuOpenScrollJump();
  initialized = true;
}
