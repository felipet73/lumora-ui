import { useMemo, useState } from 'react';
import {
  LumoraChart,
  createColumnSeries,
  createDonutSeries,
  createLineSeries,
  createStackedColumnSeries,
  type LumoraChartPoint,
  type LumoraChartSeries
} from '@lumora/ui-syncfusion';

function createDailySeries(days = 30) {
  const base = new Date('2026-01-01T00:00:00Z').getTime();
  return Array.from({ length: days }).map((_, index) => ({
    date: new Date(base + index * 24 * 60 * 60 * 1000),
    activity: 30 + Math.round(Math.sin(index / 3) * 8 + index * 0.4),
    orders: 12 + Math.round(Math.cos(index / 4) * 3 + index * 0.2),
    sessions: 80 + Math.round(Math.sin(index / 5) * 10),
    avgTicket: 95 + Math.round(Math.cos(index / 6) * 6)
  }));
}

const CATEGORY_DATA = [
  { category: 'MO', value: 120 },
  { category: 'EQ', value: 74 },
  { category: 'MAT', value: 186 },
  { category: 'TR', value: 46 },
  { category: 'OTH', value: 32 }
];

const STACKED_A = [
  { week: 'W1', value: 32 },
  { week: 'W2', value: 44 },
  { week: 'W3', value: 38 },
  { week: 'W4', value: 52 }
];
const STACKED_B = [
  { week: 'W1', value: 18 },
  { week: 'W2', value: 22 },
  { week: 'W3', value: 25 },
  { week: 'W4', value: 19 }
];
const STACKED_C = [
  { week: 'W1', value: 12 },
  { week: 'W2', value: 14 },
  { week: 'W3', value: 16 },
  { week: 'W4', value: 15 }
];

const DONUT_DATA = [
  { label: 'EcoCoins', amount: 420 },
  { label: 'Orders', amount: 270 },
  { label: 'Rewards', amount: 180 },
  { label: 'Refunds', amount: 45 },
  { label: 'Other', amount: 28 }
];

export function SyncfusionChartLineStory() {
  const data = useMemo(() => createDailySeries(30), []);
  const series = useMemo<LumoraChartSeries[]>(
    () => [
      createLineSeries({ id: 'activity', name: 'Activity', data, xField: 'date', yField: 'activity', marker: false }),
      createLineSeries({ id: 'orders', name: 'Orders', data, xField: 'date', yField: 'orders', marker: false, dashArray: '4,3' })
    ],
    [data]
  );

  return (
    <LumoraChart
      title="LumoraChart"
      subtitle="Line chart"
      series={series}
      primaryXAxis={{ valueType: 'DateTime', title: 'Date' }}
      primaryYAxis={{ title: 'Value' }}
      tooltip={{ enabled: true, shared: true }}
      legend={{ visible: true, position: 'Bottom' }}
      variant="panel"
    />
  );
}

export function SyncfusionChartColumnStory() {
  return (
    <LumoraChart
      title="LumoraChart"
      subtitle="Column chart"
      series={[createColumnSeries({ id: 'costs', name: 'Costs', data: CATEGORY_DATA, xField: 'category', yField: 'value' })]}
      primaryXAxis={{ valueType: 'Category', title: 'Group' }}
      primaryYAxis={{ title: 'Amount' }}
      legend={{ visible: false }}
      variant="panel"
    />
  );
}

export function SyncfusionChartStackedColumnStory() {
  return (
    <LumoraChart
      title="LumoraChart"
      subtitle="Stacked column chart"
      series={[
        createStackedColumnSeries({ id: 'new', name: 'New', data: STACKED_A, xField: 'week', yField: 'value' }),
        createStackedColumnSeries({ id: 'progress', name: 'Progress', data: STACKED_B, xField: 'week', yField: 'value' }),
        createStackedColumnSeries({ id: 'done', name: 'Done', data: STACKED_C, xField: 'week', yField: 'value' })
      ]}
      primaryXAxis={{ valueType: 'Category', title: 'Week' }}
      primaryYAxis={{ title: 'Count' }}
      tooltip={{ enabled: true, shared: true }}
      variant="panel"
    />
  );
}

export function SyncfusionChartDonutStory() {
  return (
    <LumoraChart
      title="LumoraChart"
      subtitle="Donut chart"
      type="donut"
      series={[createDonutSeries({ id: 'breakdown', name: 'Breakdown', data: DONUT_DATA, xField: 'label', yField: 'amount' })]}
      tooltip={{ enabled: true }}
      legend={{ visible: true, position: 'Right' }}
      variant="panel"
    />
  );
}

export function SyncfusionChartDashboardPackStory() {
  const [lastClick, setLastClick] = useState<{ seriesId: string; point: unknown } | null>(null);
  const lineData = useMemo(() => createDailySeries(14), []);

  return (
    <div className="story-stack">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
        <LumoraChart
          title="Daily Activity"
          series={[createLineSeries({ id: 'activity', data: lineData, xField: 'date', yField: 'activity', name: 'Activity' })]}
          primaryXAxis={{ valueType: 'DateTime' }}
          legend={{ visible: false }}
          height={240}
          onPointClick={setLastClick}
          variant="panel"
        />
        <LumoraChart
          title="Breakdown"
          type="donut"
          series={[createDonutSeries({ id: 'donut', data: DONUT_DATA, xField: 'label', yField: 'amount', name: 'Breakdown' })]}
          height={240}
          legend={{ visible: true, position: 'Bottom' }}
          onPointClick={setLastClick}
          variant="panel"
        />
        <LumoraChart
          title="Group Costs"
          series={[createColumnSeries({ id: 'costs', data: CATEGORY_DATA, xField: 'category', yField: 'value', name: 'Costs' })]}
          primaryXAxis={{ valueType: 'Category' }}
          legend={{ visible: false }}
          height={240}
          onPointClick={setLastClick}
          variant="panel"
        />
        <LumoraChart
          title="Weekly Stacked"
          series={[
            createStackedColumnSeries({ id: 's1', data: STACKED_A, xField: 'week', yField: 'value', name: 'New' }),
            createStackedColumnSeries({ id: 's2', data: STACKED_B, xField: 'week', yField: 'value', name: 'Progress' }),
            createStackedColumnSeries({ id: 's3', data: STACKED_C, xField: 'week', yField: 'value', name: 'Done' })
          ]}
          primaryXAxis={{ valueType: 'Category' }}
          height={240}
          onPointClick={setLastClick}
          variant="panel"
        />
      </div>
      <pre className="story-debug">{JSON.stringify({ lastClick }, null, 2)}</pre>
    </div>
  );
}

