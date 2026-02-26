import { useEffect, useMemo, useState } from 'react';
import { UiIcon, getResourceGroupIconName } from '@lumora/ui-react';
import type { ResourceProvider } from '../resources/provider';
import type { ResourceGroup, ResourceItem } from '../resources/types';

type ResourceCatalogPanelProps = {
  provider: ResourceProvider;
  onPick: (resource: ResourceItem) => void;
  draggableEnabled?: boolean;
  countryCode?: string;
  className?: string;
};

const GROUPS: ResourceGroup[] = ['MO', 'EQ', 'MAT', 'TR', 'OTH'];

export function ResourceCatalogPanel({
  provider,
  onPick,
  draggableEnabled = true,
  countryCode = 'EC',
  className
}: ResourceCatalogPanelProps) {
  const [group, setGroup] = useState<ResourceGroup>('MO');
  const [searchText, setSearchText] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [items, setItems] = useState<ResourceItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setAppliedQuery(searchText), 250);
    return () => window.clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    provider
      .search(group, appliedQuery, 50, { countryCode })
      .then((result) => {
        if (!cancelled) setItems(result);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [provider, group, appliedQuery, countryCode]);

  const title = useMemo(() => `Catalog ${group}`, [group]);

  return (
    <section className={['lu-card', className ?? ''].filter(Boolean).join(' ')} style={{ minWidth: 320 }}>
      <header className="lu-panel-header" style={{ display: 'grid', gap: 8 }}>
        <strong>{title}</strong>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {GROUPS.map((entry) => (
            <button
              key={entry}
              type="button"
              className={[
                'lu-button-base',
                'lu-focus',
                'lu-apu-mini-btn',
                entry === group ? 'is-active' : ''
              ].join(' ')}
              onClick={() => setGroup(entry)}
            >
              {entry}
            </button>
          ))}
        </div>
        <div className="lu-search">
          <span className="lu-search-icon" aria-hidden="true">
            <UiIcon icon="search" size="sm" />
          </span>
          <input
            className="lu-search-input"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Buscar recurso..."
            aria-label="Buscar recurso"
          />
        </div>
      </header>
      <div className="lu-panel-body" style={{ padding: 10 }}>
        <div
          style={{
            display: 'grid',
            gap: 6,
            maxHeight: 360,
            overflow: 'auto',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: 6,
            background: 'color-mix(in oklab, var(--surface) 90%, transparent)'
          }}
        >
          {loading ? <span className="lu-apu-notice">Searching...</span> : null}
          {!loading && !items.length ? <span className="lu-apu-notice">No results</span> : null}
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="lu-list-row lu-focus"
              draggable={draggableEnabled}
              onDragStart={(event) => {
                if (!draggableEnabled) return;
                event.dataTransfer.setData(
                  'application/x-lumora-resource',
                  JSON.stringify({ resourceId: item.id, group: item.group })
                );
                event.dataTransfer.effectAllowed = 'copy';
              }}
              onClick={() => onPick(item)}
              style={{ gridTemplateColumns: 'auto minmax(0,1fr) auto', minHeight: 40 }}
              title={`${item.code ?? item.id} · ${item.name}`}
            >
              <UiIcon icon={getResourceGroupIconName(item.group)} size="sm" />
              <span style={{ minWidth: 0, textAlign: 'left' }}>
                <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.name}
                </span>
                <span className="lu-apu-notice">
                  {item.code} · {item.unit} · {item.unitCost.toFixed(2)}
                </span>
              </span>
              <span className="lu-tag">{item.group}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
