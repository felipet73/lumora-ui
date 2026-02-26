import {
  AccumulationChartComponent,
  AccumulationLegend,
  AccumulationSeriesCollectionDirective,
  AccumulationSeriesDirective,
  AccumulationTooltip,
  AreaSeries,
  BarSeries,
  Category,
  ChartComponent,
  ColumnSeries,
  DataLabel,
  DateTime,
  Inject,
  Legend,
  LineSeries,
  PieSeries,
  SeriesCollectionDirective,
  SeriesDirective,
  StackingColumnSeries,
  Tooltip,
  type AccumulationSeriesModel,
  type SeriesModel
} from '@syncfusion/ej2-react-charts';
import { useMemo } from 'react';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraChartType =
  | 'line'
  | 'area'
  | 'column'
  | 'bar'
  | 'stackedColumn'
  | 'pie'
  | 'donut';

export type LumoraChartPoint = Record<string, unknown>;

export type LumoraChartSeries = {
  id: string;
  type: LumoraChartType;
  data: LumoraChartPoint[];
  xField: string;
  yField: string;
  name?: string;
  yField2?: string;
  marker?: boolean;
  dashArray?: string;
};

export type LumoraAxis = {
  title?: string;
  valueType?: 'Category' | 'DateTime' | 'Double';
  labelFormat?: string;
  intervalType?: string;
};

export type LumoraChartProps = LumoraSyncfusionBaseProps & {
  height?: number | string;
  width?: number | string;
  type?: LumoraChartType;
  series: LumoraChartSeries[];
  primaryXAxis?: LumoraAxis;
  primaryYAxis?: LumoraAxis;
  legend?: { visible?: boolean; position?: 'Top' | 'Bottom' | 'Left' | 'Right' };
  tooltip?: { enabled?: boolean; shared?: boolean };
  onPointClick?: (args: { seriesId: string; point: unknown }) => void;
};

function toCartesianType(type: LumoraChartType): SeriesModel['type'] {
  switch (type) {
    case 'area':
      return 'Area';
    case 'column':
      return 'Column';
    case 'bar':
      return 'Bar';
    case 'stackedColumn':
      return 'StackingColumn';
    case 'line':
    default:
      return 'Line';
  }
}

function toAccumulationInnerRadius(type: LumoraChartType) {
  return type === 'donut' ? '55%' : '0%';
}

function normalizeSeriesType(chartType: LumoraChartType | undefined, seriesType: LumoraChartType): LumoraChartType {
  return seriesType ?? chartType ?? 'line';
}

function isAccumulationType(type: LumoraChartType) {
  return type === 'pie' || type === 'donut';
}

export function LumoraChart({
  className,
  title = 'LumoraChart',
  subtitle,
  style,
  id,
  variant = 'panel',
  height = 320,
  width = '100%',
  type,
  series,
  primaryXAxis,
  primaryYAxis,
  legend,
  tooltip,
  onPointClick
}: LumoraChartProps) {
  initSyncfusion();

  const resolvedSeries = series ?? [];
  const firstType = normalizeSeriesType(type, resolvedSeries[0]?.type ?? 'line');
  const accumulationMode = isAccumulationType(firstType) && resolvedSeries.every((s) => isAccumulationType(s.type));

  const legendSettings = {
    visible: legend?.visible ?? resolvedSeries.length > 1,
    position: legend?.position ?? 'Bottom'
  } as const;
  const tooltipSettings = {
    enable: tooltip?.enabled ?? true,
    shared: tooltip?.shared ?? !accumulationMode
  } as const;

  const xAxisSettings = useMemo(
    () => ({
      valueType: primaryXAxis?.valueType ?? 'Category',
      title: primaryXAxis?.title,
      labelFormat: primaryXAxis?.labelFormat,
      intervalType: primaryXAxis?.intervalType,
      majorGridLines: { width: 0.5 },
      lineStyle: { width: 0 },
      labelStyle: { size: '11px' }
    }),
    [primaryXAxis]
  );

  const yAxisSettings = useMemo(
    () => ({
      valueType: primaryYAxis?.valueType ?? 'Double',
      title: primaryYAxis?.title,
      labelFormat: primaryYAxis?.labelFormat,
      intervalType: primaryYAxis?.intervalType,
      majorGridLines: { width: 0.5 },
      lineStyle: { width: 0 },
      labelStyle: { size: '11px' }
    }),
    [primaryYAxis]
  );

  const renderCartesian = () => (
    <ChartComponent
      className="e-control e-chart lu-chart"
      id={id ? `${id}-chart` : undefined}
      height={String(height)}
      width={String(width)}
      primaryXAxis={xAxisSettings as unknown as object}
      primaryYAxis={yAxisSettings as unknown as object}
      legendSettings={legendSettings}
      tooltip={tooltipSettings}
      chartArea={{ border: { width: 0 } }}
      margin={{ left: 8, right: 8, top: 8, bottom: 8 }}
      pointClick={(args: unknown) => {
        const raw = args as {
          series?: { name?: string };
          point?: unknown;
        };
        const pointSeriesName = raw.series?.name;
        const seriesId = resolvedSeries.find((s) => s.name === pointSeriesName)?.id ?? pointSeriesName ?? resolvedSeries[0]?.id ?? 'series';
        onPointClick?.({ seriesId, point: raw.point });
      }}
    >
      <Inject services={[LineSeries, ColumnSeries, BarSeries, AreaSeries, StackingColumnSeries, Tooltip, Legend, Category, DateTime, DataLabel]} />
      <SeriesCollectionDirective>
        {resolvedSeries.map((entry) => (
          <SeriesDirective
            key={entry.id}
            dataSource={entry.data}
            xName={entry.xField}
            yName={entry.yField}
            name={entry.name ?? entry.id}
            type={toCartesianType(normalizeSeriesType(type, entry.type))}
            marker={{ visible: entry.marker ?? false }}
            dashArray={entry.dashArray}
          />
        ))}
      </SeriesCollectionDirective>
    </ChartComponent>
  );

  const renderAccumulation = () => {
    const first = resolvedSeries[0];
    if (!first) {
      return null;
    }
    const accumulationType = normalizeSeriesType(type, first.type);
    return (
      <AccumulationChartComponent
        className="e-control e-accumulationchart lu-chart"
        id={id ? `${id}-accumulation` : undefined}
        height={String(height)}
        width={String(width)}
        legendSettings={legendSettings}
        tooltip={tooltipSettings}
        enableSmartLabels={true}
        pointClick={(args: unknown) => {
          const raw = args as { point?: unknown };
          onPointClick?.({ seriesId: first.id, point: raw.point });
        }}
      >
        <Inject services={[PieSeries, AccumulationLegend, AccumulationTooltip, DataLabel]} />
        <AccumulationSeriesCollectionDirective>
          <AccumulationSeriesDirective
            type="Pie"
            dataSource={first.data}
            xName={first.xField}
            yName={first.yField}
            name={first.name ?? first.id}
            innerRadius={toAccumulationInnerRadius(accumulationType)}
            dataLabel={{ visible: false }}
          />
        </AccumulationSeriesCollectionDirective>
      </AccumulationChartComponent>
    );
  };

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">{accumulationMode ? renderAccumulation() : renderCartesian()}</div>
    </div>
  );
}
