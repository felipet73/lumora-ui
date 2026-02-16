import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

export type TabsProps = {
  items: TabItem[];
  defaultTabId?: string;
};

export function Tabs({ items, defaultTabId }: TabsProps) {
  const initial = useMemo(() => defaultTabId ?? items[0]?.id ?? '', [defaultTabId, items]);
  const [activeId, setActiveId] = useState(initial);

  const active = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <section className="lu-tabs">
      <div className="lu-tabs-list" role="tablist" aria-label="Tabs">
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            className="lu-tab-trigger lu-focus"
            aria-selected={item.id === active?.id}
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="lu-tab-panel" role="tabpanel">
        {active?.content}
      </div>
    </section>
  );
}