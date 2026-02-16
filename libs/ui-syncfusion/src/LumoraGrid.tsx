import { cx, MockBody, MockTitle } from './utils';
import type { LumoraSyncfusionBaseProps } from './types';

export type LumoraGridProps = LumoraSyncfusionBaseProps & {
  columns: string[];
  rows: Array<Record<string, string | number>>;
};

export function LumoraGrid({ columns, rows, className, title = 'LumoraGrid', subtitle, style, id }: LumoraGridProps) {
  return (
    <div id={id} style={style} className={cx('lu-syncfusion', 'lu-card', 'lu-syncfusion-grid', className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <table className="e-control e-grid">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx}>
                {columns.map((col) => (
                  <td key={col}>{String(row[col] ?? '')}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </MockBody>
    </div>
  );
}