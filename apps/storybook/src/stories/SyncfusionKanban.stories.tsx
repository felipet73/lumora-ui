import { useState } from 'react';
import { LumoraKanban, type LumoraKanbanCard } from '@lumora/ui-syncfusion';

const INITIAL_CARDS: LumoraKanbanCard[] = [
  {
    id: 'kb-1',
    status: 'Todo',
    title: 'Definir recursos MO',
    description: 'Catalogo base Ecuador v0',
    priority: 'high',
    assignee: 'Felipe Mora',
    tags: ['MO']
  },
  {
    id: 'kb-2',
    status: 'Todo',
    title: 'Clasificar MAT',
    description: 'Mapeo MasterFormat + overlay EC',
    priority: 'med',
    assignee: 'Ana Torres',
    tags: ['MAT']
  },
  {
    id: 'kb-3',
    status: 'InProgress',
    title: 'LumoraGrid APU',
    description: 'Edicion inline qty/unitCost',
    priority: 'high',
    assignee: 'Felipe Mora',
    tags: ['Grid']
  },
  {
    id: 'kb-4',
    status: 'InProgress',
    title: 'DnD a grid',
    description: 'Drop de ResourceCatalogPanel',
    priority: 'med',
    assignee: 'Diego Cruz',
    tags: ['DnD']
  },
  {
    id: 'kb-5',
    status: 'Done',
    title: 'Tokens danger',
    description: 'Estados forbidden/error',
    priority: 'low',
    assignee: 'Ana Torres',
    tags: ['Design']
  },
  {
    id: 'kb-6',
    status: 'Done',
    title: 'DropDownTree wrapper',
    description: 'Template folder/leaf + popup slot',
    priority: 'med',
    assignee: 'Felipe Mora',
    tags: ['DDT']
  }
];

function useKanbanCards() {
  const [cards, setCards] = useState<LumoraKanbanCard[]>(INITIAL_CARDS);
  return {
    cards,
    setCards,
    updateStatus(cardId: string, to: string) {
      setCards((prev) => prev.map((card) => (card.id === cardId ? { ...card, status: to } : card)));
    }
  };
}

export function SyncfusionKanbanStory() {
  const kanban = useKanbanCards();
  return (
    <LumoraKanban
      title="LumoraKanban"
      subtitle="Syncfusion-backed wrapper (Lumora API)"
      cards={kanban.cards}
      columns={[
        { key: 'Todo', header: 'Backlog' },
        { key: 'InProgress', header: 'In progress' },
        { key: 'Done', header: 'Done' }
      ]}
      onCardClick={(card) => console.log('kanban card click', card)}
      onCardDrop={({ cardId, to }) => {
        kanban.updateStatus(cardId, to);
        console.log('kanban card drop', { cardId, to });
      }}
      variant="panel"
      height={360}
    />
  );
}

export function SyncfusionKanbanSwimlaneStory() {
  const kanban = useKanbanCards();
  return (
    <LumoraKanban
      title="LumoraKanban"
      subtitle="Swimlane by assignee"
      cards={kanban.cards}
      columns={[
        { key: 'Todo', header: 'Backlog' },
        { key: 'InProgress', header: 'In progress' },
        { key: 'Done', header: 'Done' }
      ]}
      swimlaneKeyField="assignee"
      onCardDrop={({ cardId, to }) => kanban.updateStatus(cardId, to)}
      variant="panel"
      height={420}
    />
  );
}

