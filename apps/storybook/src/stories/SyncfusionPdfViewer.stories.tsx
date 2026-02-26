import { LumoraPdfViewer } from '@lumora/ui-syncfusion';

const SAMPLE_PDF_URL = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';

export function SyncfusionPdfViewerStory() {
  return (
    <LumoraPdfViewer
      title="LumoraPdfViewer"
      subtitle="Syncfusion-backed wrapper (fallback preview in Storybook)"
      url={SAMPLE_PDF_URL}
      toolbarPreset="standard"
      enableToolbar
      height={700}
      style={{ maxWidth: 1440, margin: '0 auto' }}
    />
  );
}

export function SyncfusionPdfViewerMinimalStory() {
  return (
    <LumoraPdfViewer
      title="LumoraPdfViewer"
      subtitle="Minimal toolbar preset (fallback preview)"
      url={SAMPLE_PDF_URL}
      toolbarPreset="minimal"
      enableToolbar
      height={600}
      style={{ maxWidth: 1440, margin: '0 auto' }}
    />
  );
}
