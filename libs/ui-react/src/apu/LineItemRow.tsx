import { useMemo } from 'react';
import type { LineItem } from './types';

type LineItemRowProps = {
  line: LineItem;
  onChange: (next: LineItem) => void;
  onDuplicate: (lineId: string) => void;
  onDelete: (lineId: string) => void;
};

function formatMoney(value: number) {
  return Number.isFinite(value) ? value.toFixed(2) : '0.00';
}

export function LineItemRow({ line, onChange, onDuplicate, onDelete }: LineItemRowProps) {
  const subtotal = useMemo(() => line.qty * line.unitCost, [line.qty, line.unitCost]);
  return (
    <div className="lu-apu-line-row">
      <div className="lu-apu-line-name" title={line.name}>
        {line.name}
      </div>
      <span className="lu-tag">{line.unit}</span>
      <input
        className="lu-input-base lu-focus lu-apu-inline-input"
        type="number"
        value={line.qty}
        onChange={(event) => onChange({ ...line, qty: Number(event.target.value), subtotal: Number(event.target.value) * line.unitCost })}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            (event.target as HTMLInputElement).blur();
          }
        }}
      />
      <input
        className="lu-input-base lu-focus lu-apu-inline-input"
        type="number"
        value={line.unitCost}
        onChange={(event) =>
          onChange({ ...line, unitCost: Number(event.target.value), subtotal: Number(event.target.value) * line.qty })
        }
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            (event.target as HTMLInputElement).blur();
          }
        }}
      />
      <div className="lu-apu-line-subtotal">{formatMoney(subtotal)}</div>
      <div className="lu-apu-line-actions">
        <button type="button" className="lu-button-base lu-focus lu-apu-mini-btn" onClick={() => onDuplicate(line.id)}>
          Duplicate
        </button>
        <button type="button" className="lu-button-base lu-focus lu-apu-mini-btn" onClick={() => onDelete(line.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
