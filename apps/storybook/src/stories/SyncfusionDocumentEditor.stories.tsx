import { LumoraDocumentEditor } from '@lumora/ui-syncfusion';

const demoSfdt = {
  sections: [
    {
      blocks: [
        {
          inlines: [
            { text: 'Lumora Document Editor' }
          ]
        },
        {
          inlines: [
            { text: 'Documento demo SFDT para Storybook.' }
          ]
        }
      ]
    }
  ]
};

export function SyncfusionDocumentEditorStory() {
  return (
    <LumoraDocumentEditor
      title="LumoraDocumentEditor"
      subtitle="Syncfusion-backed wrapper (toolbar on)"
      sfdt={demoSfdt}
      height={620}
      style={{ maxWidth: 1440, margin: '0 auto' }}
      onCreated={() => {
        // story smoke test
      }}
    />
  );
}

export function SyncfusionDocumentEditorReadOnlyStory() {
  return (
    <LumoraDocumentEditor
      title="LumoraDocumentEditor"
      subtitle="Read-only mode"
      sfdt={demoSfdt}
      readOnly
      enableToolbar={false}
      height={560}
      style={{ maxWidth: 1440, margin: '0 auto' }}
    />
  );
}

