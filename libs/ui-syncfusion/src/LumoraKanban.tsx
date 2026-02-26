import {
  KanbanComponent,
  ColumnsDirective,
  ColumnDirective,
  type CardSettingsModel
} from '@syncfusion/ej2-react-kanban';
import type { ReactNode } from 'react';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraKanbanCard = {
  id: string;
  title: string;
  description?: string;
  status: string;
  assignee?: string;
  tags?: string[];
  priority?: 'low' | 'med' | 'high';
  meta?: unknown;
};

export type LumoraKanbanColumn = {
  key: string;
  header: string;
  allowToggle?: boolean;
  isExpanded?: boolean;
  minCount?: number;
  maxCount?: number;
};

export type LumoraKanbanProps = LumoraSyncfusionBaseProps & {
  cards: LumoraKanbanCard[];
  columns: LumoraKanbanColumn[];
  keyField?: string;
  height?: number | string;
  width?: number | string;
  swimlaneKeyField?: string;
  cardSettings?: { headerField?: string; contentField?: string };
  cardTemplate?: (card: LumoraKanbanCard) => ReactNode;
  columnTemplate?: (col: LumoraKanbanColumn) => ReactNode;
  onCardDrop?: (args: { cardId: string; from: string; to: string; card: LumoraKanbanCard }) => void;
  onCardClick?: (card: LumoraKanbanCard) => void;
};

function priorityLabel(priority?: LumoraKanbanCard['priority']) {
  if (!priority) return null;
  if (priority === 'high') return { label: 'High', variant: 'danger' as const };
  if (priority === 'med') return { label: 'Med', variant: 'accent' as const };
  return { label: 'Low', variant: 'default' as const };
}

function DefaultCardTemplate({ card }: { card: LumoraKanbanCard }) {
  const priority = priorityLabel(card.priority);
  const initials = (card.assignee ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="lu-kanban-card">
      <div className="lu-kanban-card__head">
        <strong className="lu-kanban-card__title" title={card.title}>
          {card.title}
        </strong>
        {initials ? <span className="lu-kanban-card__avatar" title={card.assignee}>{initials}</span> : null}
      </div>
      {card.description ? (
        <p className="lu-kanban-card__desc" title={card.description}>
          {card.description}
        </p>
      ) : null}
      <div className="lu-kanban-card__chips">
        {priority ? <span className={['lu-grid-badge', `is-${priority.variant}`].join(' ')}>{priority.label}</span> : null}
        {card.tags?.slice(0, 2).map((tag) => (
          <span key={tag} className="lu-grid-badge is-default">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function extractCardFromArgs(args: unknown): LumoraKanbanCard | undefined {
  const payload = args as {
    data?: unknown;
    cardData?: unknown;
  };
  const candidate = (payload.cardData ?? payload.data) as LumoraKanbanCard | LumoraKanbanCard[] | undefined;
  return Array.isArray(candidate) ? candidate[0] : candidate;
}

function extractDragStatuses(args: unknown, keyField: string): { from?: string; to?: string } {
  const payload = args as Record<string, unknown>;
  const data = extractCardFromArgs(args);
  const changedRecords = payload.changedRecords as Array<Record<string, unknown>> | undefined;
  const changed = changedRecords?.[0];
  return {
    from: typeof payload.previousColumnKey === 'string' ? payload.previousColumnKey : undefined,
    to:
      (typeof payload.currentColumnKey === 'string' ? payload.currentColumnKey : undefined) ??
      (changed && typeof changed[keyField] === 'string' ? (changed[keyField] as string) : undefined) ??
      data?.status
  };
}

export function LumoraKanban({
  cards,
  columns,
  keyField = 'status',
  height = '100%',
  width = '100%',
  swimlaneKeyField,
  cardSettings,
  cardTemplate,
  columnTemplate,
  onCardDrop,
  onCardClick,
  className,
  title = 'LumoraKanban',
  subtitle,
  style,
  id,
  variant = 'panel'
}: LumoraKanbanProps) {
  initSyncfusion();

  const resolvedCardSettings: CardSettingsModel = {
    headerField: cardSettings?.headerField ?? 'title',
    contentField: cardSettings?.contentField ?? 'description',
    template: ((props: unknown) =>
      cardTemplate ? cardTemplate(props as LumoraKanbanCard) : <DefaultCardTemplate card={props as LumoraKanbanCard} />) as unknown as string
  };

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <KanbanComponent
          className="e-control e-kanban lu-syncfusion-kanban"
          keyField={keyField}
          dataSource={cards}
          cardSettings={resolvedCardSettings}
          height={height}
          width={width}
          swimlaneSettings={swimlaneKeyField ? ({ keyField: swimlaneKeyField } as unknown as object) : undefined}
          cardClick={(args: unknown) => {
            const card = extractCardFromArgs(args);
            if (card) onCardClick?.(card);
          }}
          dragStop={(args: unknown) => {
            const card = extractCardFromArgs(args);
            if (!card || !onCardDrop) return;
            const { from, to } = extractDragStatuses(args, keyField);
            onCardDrop({
              cardId: card.id,
              from: from ?? card.status,
              to: to ?? card.status,
              card: { ...card, status: to ?? card.status }
            });
          }}
        >
          <ColumnsDirective>
            {columns.map((column) => (
              <ColumnDirective
                key={column.key}
                keyField={column.key}
                headerText={`${column.header} - ${cards.filter((card) => card.status === column.key).length} items`}
                allowToggle={column.allowToggle}
                isExpanded={column.isExpanded}
                minCount={column.minCount}
                maxCount={column.maxCount}
              />
            ))}
          </ColumnsDirective>
        </KanbanComponent>
      </div>
    </div>
  );
}
