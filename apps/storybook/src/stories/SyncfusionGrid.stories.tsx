import { LumoraGrid } from '@lumora/ui-syncfusion';

const mockRows = [
  { name: 'Asset A', type: 'Mesh', status: 'Ready' },
  { name: 'Asset B', type: 'Material', status: 'Review' },
  { name: 'Asset C', type: 'Texture', status: 'Draft' }
];

export function SyncfusionGridStory() {
  return (
    <LumoraGrid
      title="LumoraGrid"
      subtitle="Mock wrapper preview"
      columns={['name', 'type', 'status']}
      rows={mockRows}
    />
  );
}