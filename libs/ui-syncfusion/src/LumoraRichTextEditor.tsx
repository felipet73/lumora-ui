import {
  HtmlEditor,
  Image,
  Inject,
  Link,
  QuickToolbar,
  RichTextEditorComponent,
  Table,
  Toolbar
} from '@syncfusion/ej2-react-richtexteditor';
import { useMemo } from 'react';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraRichTextEditorProps = LumoraSyncfusionBaseProps & {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  height?: number | string;
  readOnly?: boolean;
  toolbarPreset?: 'minimal' | 'standard' | 'full';
  customToolbarItems?: unknown[];
  onBlur?: () => void;
  onFocus?: () => void;
  inline?: boolean;
};

function getToolbarItems(preset: LumoraRichTextEditorProps['toolbarPreset']) {
  switch (preset) {
    case 'minimal':
      return ['Bold', 'Italic', 'Underline', '|', 'OrderedList', 'UnorderedList', '|', 'CreateLink'];
    case 'full':
      return [
        'Undo',
        'Redo',
        '|',
        'Bold',
        'Italic',
        'Underline',
        '|',
        'Formats',
        'Alignments',
        '|',
        'OrderedList',
        'UnorderedList',
        '|',
        'CreateLink',
        'Image',
        'CreateTable',
        '|',
        'SourceCode'
      ];
    case 'standard':
    default:
      return [
        'Undo',
        'Redo',
        '|',
        'Bold',
        'Italic',
        'Underline',
        '|',
        'Formats',
        '|',
        'OrderedList',
        'UnorderedList',
        '|',
        'CreateLink',
        'CreateTable'
      ];
  }
}

export function LumoraRichTextEditor({
  className,
  title = 'LumoraRichTextEditor',
  subtitle,
  style,
  id,
  variant = 'panel',
  value,
  onChange,
  placeholder = 'Write rich text...',
  height = 260,
  readOnly = false,
  toolbarPreset = 'standard',
  customToolbarItems,
  onBlur,
  onFocus,
  inline = false
}: LumoraRichTextEditorProps) {
  initSyncfusion();

  const toolbarItems = useMemo(
    () => (customToolbarItems?.length ? customToolbarItems : getToolbarItems(toolbarPreset)),
    [customToolbarItems, toolbarPreset]
  );

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <RichTextEditorComponent
          className="e-control e-richtexteditor lu-syncfusion-rte"
          value={value}
          height={String(height)}
          readonly={readOnly}
          placeholder={placeholder}
          toolbarSettings={{ items: toolbarItems as unknown as string[] }}
          inlineMode={{ enable: inline, onSelection: true }}
          change={(args: unknown) => {
            const raw = args as { value?: string };
            onChange(raw.value ?? '');
          }}
          blur={() => onBlur?.()}
          focus={() => onFocus?.()}
        >
          <Inject services={[Toolbar, Link, Image, HtmlEditor, QuickToolbar, Table]} />
        </RichTextEditorComponent>
      </div>
    </div>
  );
}
