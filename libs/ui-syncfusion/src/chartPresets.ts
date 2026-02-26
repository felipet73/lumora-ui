import type { LumoraChartPoint, LumoraChartSeries, LumoraChartType } from './LumoraChart';

type BasePresetArgs = {
  id: string;
  data: LumoraChartPoint[];
  xField: string;
  yField: string;
  name?: string;
  marker?: boolean;
  dashArray?: string;
};

function createSeries(type: LumoraChartType, args: BasePresetArgs): LumoraChartSeries {
  return {
    id: args.id,
    type,
    data: args.data,
    xField: args.xField,
    yField: args.yField,
    name: args.name ?? args.id,
    marker: args.marker ?? false,
    dashArray: args.dashArray
  };
}

export function createLineSeries(args: BasePresetArgs): LumoraChartSeries {
  return createSeries('line', args);
}

export function createColumnSeries(args: BasePresetArgs): LumoraChartSeries {
  return createSeries('column', args);
}

export function createStackedColumnSeries(args: BasePresetArgs): LumoraChartSeries {
  return createSeries('stackedColumn', args);
}

export function createDonutSeries(args: BasePresetArgs): LumoraChartSeries {
  return createSeries('donut', args);
}

