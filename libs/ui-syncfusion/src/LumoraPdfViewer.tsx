import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraPdfViewerProps = LumoraSyncfusionBaseProps;

export function LumoraPdfViewer({ className, title = 'LumoraPdfViewer', subtitle, style, id, children }: LumoraPdfViewerProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-panel', 'lu-syncfusion-pdf-viewer', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <div className="e-control e-pdfviewer">{children ?? 'PDF Viewer wrapper placeholder'}</div>
      </MockBody>
    </div>
  );
}