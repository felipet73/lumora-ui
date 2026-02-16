import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraKanbanProps = LumoraSyncfusionBaseProps;

export function LumoraKanban({ className, title = 'LumoraKanban', subtitle, style, id, children }: LumoraKanbanProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-card', 'lu-syncfusion-kanban', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <div className="e-control e-kanban">{children ?? 'Kanban wrapper placeholder'}</div>
      </MockBody>
    </div>
  );
}