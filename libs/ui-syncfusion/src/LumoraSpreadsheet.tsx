import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraSpreadsheetProps = LumoraSyncfusionBaseProps;

export function LumoraSpreadsheet({ className, title = 'LumoraSpreadsheet', subtitle, style, id, children }: LumoraSpreadsheetProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-panel', 'lu-syncfusion-spreadsheet', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <div className="e-control e-spreadsheet">{children ?? 'Spreadsheet wrapper placeholder'}</div>
      </MockBody>
    </div>
  );
}