import { useState } from 'react';
import { LumoraDiagram } from '@lumora/ui-syncfusion';

export function SyncfusionDiagramStory() {
  const [selectionInfo, setSelectionInfo] = useState<string>('none');

  return (
    <LumoraDiagram
      title="LumoraDiagram"
      subtitle={`Syncfusion-backed wrapper (selection: ${selectionInfo})`}
      height={320}
      onSelectionChange={(args) => {
        const first = (args as { newValue?: { nodes?: Array<{ id?: string }> } }).newValue?.nodes?.[0];
        setSelectionInfo(first?.id ?? 'none');
      }}
    />
  );
}
