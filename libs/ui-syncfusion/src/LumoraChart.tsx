import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraChartProps = LumoraSyncfusionBaseProps;

export function LumoraChart({ className, title = 'LumoraChart', subtitle, style, id, children }: LumoraChartProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-card', 'lu-syncfusion-chart', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <div className="e-control e-chart">{children ?? 'Chart wrapper placeholder'}</div>
      </MockBody>
    </div>
  );
}