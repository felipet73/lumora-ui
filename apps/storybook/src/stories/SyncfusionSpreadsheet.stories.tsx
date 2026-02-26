import { LumoraSpreadsheet } from '@lumora/ui-syncfusion';

const rows = [
  { Asset: 'HeroMesh', Type: 'Mesh', Status: 'Ready' },
  { Asset: 'GlassMat', Type: 'Material', Status: 'Review' },
  { Asset: 'UIAtlas', Type: 'Texture', Status: 'Draft' }
];

export function SyncfusionSpreadsheetStory() {
  return (
    <LumoraSpreadsheet
      title="LumoraSpreadsheet"
      subtitle="Syncfusion-backed wrapper (basic)"
      data={rows}
      height={820}
      width="1460px"
      style={{ maxWidth: 1460, width: '100%', margin: '0 auto' }}
    />
  );
}
