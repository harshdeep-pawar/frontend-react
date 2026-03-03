import { memo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const COLORS = {
  INFO: '#3fb950',
  ERROR: '#f85149',
  WARNING: '#d29922',
  DEBUG: '#58a6ff',
};

const CATEGORY_ORDER = ['INFO', 'WARNING', 'DEBUG', 'ERROR'];

function EventChartComponent({ categoryStats }) {
  const data = CATEGORY_ORDER.map((category) => ({
    name: category,
    count: categoryStats[category] || 0,
    fill: COLORS[category],
  }));

  return (
    <div
      style={{
        backgroundColor: '#161b22',
        borderRadius: '8px',
        padding: '16px',
        height: 200,
        border: '1px solid #30363d',
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
          layout="vertical"
        >
          <XAxis type="number" stroke="#8b949e" fontSize={12} />
          <YAxis
            type="category"
            dataKey="name"
            stroke="#8b949e"
            fontSize={12}
            width={60}
            tick={{ fill: '#c9d1d9' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#21262d',
              border: '1px solid #30363d',
              borderRadius: '6px',
            }}
            labelStyle={{ color: '#c9d1d9' }}
            itemStyle={{ color: '#8b949e' }}
            formatter={(value) => [value, 'Count']}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={24}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export const EventChart = memo(EventChartComponent);
