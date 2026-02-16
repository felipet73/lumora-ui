import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraRichTextEditorProps = LumoraSyncfusionBaseProps;

export function LumoraRichTextEditor({ className, title = 'LumoraRichTextEditor', subtitle, style, id, children }: LumoraRichTextEditorProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-card', 'lu-syncfusion-rich-text-editor', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <div className="e-control e-richtexteditor">{children ?? 'Rich Text Editor wrapper placeholder'}</div>
      </MockBody>
    </div>
  );
}