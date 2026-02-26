import { ChevronRight, MoreHorizontal } from 'lucide-react';
import type { NavItem } from './types';

export type LumoraBreadcrumbsProps = {
  items: NavItem[];
};

function collapseItems(items: NavItem[]) {
  if (items.length <= 4) {
    return items;
  }
  return [items[0], { id: '__ellipsis__', label: 'More' }, ...items.slice(-2)];
}

export function LumoraBreadcrumbs({ items }: LumoraBreadcrumbsProps) {
  const visibleItems = collapseItems(items);
  return (
    <nav className="lu-breadcrumbs" aria-label="Breadcrumb">
      {visibleItems.map((item, index) => {
        const isLast = index === visibleItems.length - 1;
        const isEllipsis = item.id === '__ellipsis__';
        return (
          <span key={`${item.id}-${index}`} className="lu-breadcrumbs-item-wrap">
            {isEllipsis ? (
              <span className="lu-glass-chip lu-breadcrumbs-ellipsis" aria-hidden="true">
                <MoreHorizontal size={14} />
              </span>
            ) : item.href && !isLast ? (
              <a className="lu-breadcrumbs-link lu-breadcrumbs-chip lu-glass-chip lu-focus" href={item.href}>
                {item.icon ? <span className="lu-breadcrumbs-icon">{item.icon}</span> : null}
                <span className="lu-breadcrumbs-label">{item.label}</span>
              </a>
            ) : (
              <span
                className={['lu-breadcrumbs-link', 'lu-breadcrumbs-chip', 'lu-glass-chip', isLast ? 'is-current' : '']
                  .filter(Boolean)
                  .join(' ')}
                aria-current={isLast ? 'page' : undefined}
              >
                {isLast ? <span className="lu-breadcrumbs-current-dot" aria-hidden="true" /> : null}
                {item.icon ? <span className="lu-breadcrumbs-icon">{item.icon}</span> : null}
                <span className="lu-breadcrumbs-label">{item.label}</span>
              </span>
            )}
            {!isLast ? (
              <span className="lu-breadcrumbs-sep" aria-hidden="true">
                <ChevronRight size={13} />
              </span>
            ) : null}
          </span>
        );
      })}
    </nav>
  );
}
