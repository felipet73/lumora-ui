import { useState } from 'react';
import { LumoraRichTextEditor } from '@lumora/ui-syncfusion';

const INITIAL_HTML = `
  <h3>Notas de obra</h3>
  <p>Resumen de avance semanal para <strong>frente norte</strong>.</p>
  <ul>
    <li>Materiales recibidos</li>
    <li>Cuadrilla reprogramada</li>
    <li>Inspeccion QA pendiente</li>
  </ul>
`;

export function SyncfusionRichTextEditorStory() {
  const [value, setValue] = useState(INITIAL_HTML);
  return (
    <LumoraRichTextEditor
      title="LumoraRichTextEditor"
      subtitle="Standard toolbar preset"
      value={value}
      onChange={setValue}
      toolbarPreset="standard"
      placeholder="Write scene notes..."
      height={280}
      variant="panel"
    />
  );
}

export function SyncfusionRichTextEditorMinimalStory() {
  const [value, setValue] = useState('<p>Checklist rapido</p>');
  return (
    <LumoraRichTextEditor
      title="LumoraRichTextEditor"
      subtitle="Minimal toolbar preset"
      value={value}
      onChange={setValue}
      toolbarPreset="minimal"
      height={220}
      variant="panel"
    />
  );
}

export function SyncfusionRichTextEditorReadOnlyStory() {
  return (
    <LumoraRichTextEditor
      title="LumoraRichTextEditor"
      subtitle="Read-only mode"
      value={INITIAL_HTML}
      onChange={() => undefined}
      readOnly={true}
      toolbarPreset="minimal"
      height={240}
      variant="panel"
    />
  );
}

export function SyncfusionRichTextEditorInPanelStory() {
  const [value, setValue] = useState('<p>Inline mode demo</p>');
  return (
    <div className="lu-card" style={{ padding: 12 }}>
      <LumoraRichTextEditor
        title="LumoraRichTextEditor"
        subtitle="Inline mode"
        value={value}
        onChange={setValue}
        toolbarPreset="standard"
        inline={true}
        height={220}
        variant="panel"
      />
    </div>
  );
}

