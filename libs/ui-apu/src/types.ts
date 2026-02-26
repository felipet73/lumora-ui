import type { ApuItem, GroupKey, LineItem } from '@lumora/ui-react';

export type ApuGroupKey = GroupKey;
export type ApuComponentLine = LineItem;
export type ApuInspectorItem = ApuItem;

export type ApuGroupTotals = Record<ApuGroupKey, number>;

export function recalcLine(line: ApuComponentLine): ApuComponentLine {
  const qty = Number(line.qty ?? 0);
  const unitCost = Number(line.unitCost ?? 0);
  return {
    ...line,
    qty,
    unitCost,
    subtotal: qty * unitCost
  };
}

export function recalcLines(lines: ApuComponentLine[]): ApuComponentLine[] {
  return lines.map(recalcLine);
}

export function sumLines(lines: ApuComponentLine[]): number {
  return lines.reduce((acc, line) => acc + Number(line.subtotal ?? Number(line.qty ?? 0) * Number(line.unitCost ?? 0)), 0);
}
