import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { Skeleton } from 'antd';
import { useTheme } from '@/theme/ThemeProvider';
import { lightTheme, darkTheme } from '@/theme/tokens';

const formatBucketLabel = (date, granularity) =>
  granularity === 'week' ? `Wk of ${dayjs(date).format('MMM D')}` : dayjs(date).format('MMM D');

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line dark:border-line-dark bg-surface dark:bg-surface-dark p-3 shadow-dropdown-light dark:shadow-dropdown-dark">
      <p className="mb-1 text-xs font-semibold text-ink-primary dark:text-ink-primary-dark">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-xs" style={{ color: entry.color }}>
          {entry.name}: {entry.dataKey === 'revenue' ? `₹${entry.value.toLocaleString('en-IN')}` : entry.value}
        </p>
      ))}
    </div>
  );
};

const RevenueTrendChart = ({ data, loading }) => {
  const { isDark } = useTheme();
  const tokens = isDark ? darkTheme.colors : lightTheme.colors;
  const granularity = data?.granularity ?? 'day';
  const points = (data?.points ?? []).map((p) => ({ ...p, label: formatBucketLabel(p.date, granularity) }));

  return (
    <div className="rounded-card border border-line dark:border-line-dark bg-surface dark:bg-surface-dark p-6 shadow-card-light dark:shadow-card-dark transition-theme">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg bg-primary-subtle p-2 dark:bg-primary-dark-subtle">
          <TrendingUp className="text-primary dark:text-primary-dark" size={20} />
        </div>
        <h3 className="text-base font-semibold text-ink-primary dark:text-ink-primary-dark">Revenue vs Bookings</h3>
      </div>

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : points.length === 0 ? (
        <div className="flex h-[300px] items-center justify-center text-sm text-ink-muted dark:text-ink-muted-dark">
          No data in this range
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={points}>
            <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} />
            <XAxis dataKey="label" tick={{ fontSize: 12, fill: tokens.text.muted }} />
            <YAxis yAxisId="left" tick={{ fontSize: 12, fill: tokens.text.muted }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: tokens.text.muted }} />
            <Tooltip content={<ChartTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: tokens.text.secondary }} />
            <Bar yAxisId="left" dataKey="revenue" fill={tokens.secondary.DEFAULT} name="Revenue (₹)" radius={[6, 6, 0, 0]} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="bookings"
              stroke={tokens.primary.DEFAULT}
              strokeWidth={3}
              name="Bookings"
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

RevenueTrendChart.propTypes = {
  data: PropTypes.shape({ granularity: PropTypes.string, points: PropTypes.array }),
  loading: PropTypes.bool,
};

export default RevenueTrendChart;
