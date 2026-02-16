import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraDiagramProps = LumoraSyncfusionBaseProps;

export function LumoraDiagram({ className, title = 'LumoraDiagram', subtitle, style, id, children }: LumoraDiagramProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-panel', 'lu-syncfusion-diagram', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <div className="e-control e-diagram">{children ?? 'Diagram wrapper placeholder'}</div>
      </MockBody>
    </div>
  );
}