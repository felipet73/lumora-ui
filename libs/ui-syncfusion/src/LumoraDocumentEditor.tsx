import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraDocumentEditorProps = LumoraSyncfusionBaseProps;

export function LumoraDocumentEditor({ className, title = 'LumoraDocumentEditor', subtitle, style, id, children }: LumoraDocumentEditorProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-panel', 'lu-syncfusion-document-editor', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <div className="e-control e-documenteditor">{children ?? 'Document Editor wrapper placeholder'}</div>
      </MockBody>
    </div>
  );
}