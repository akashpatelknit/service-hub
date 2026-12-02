import PropTypes from 'prop-types';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3 } from 'lucide-react';
import { Skeleton } from 'antd';
import { useTheme } from '@/theme/ThemeProvider';
import { lightTheme, darkTheme } from '@/theme/tokens';

// Same green/amber/red growth-rate threshold as the previous dashboard — carried
// over deliberately per the redesign brief ("preserve this, it's already good").
const growthColor = (tokens, growthRate) => {
  if (growthRate >= 15) return tokens.primary.DEFAULT;
  if (growthRate >= 5) return tokens.warning.DEFAULT;
  return tokens.danger.DEFAULT;
};

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { categoryName, bookingCount, revenue, growthRate } = payload[0].payload;
  return (
    <div className="rounded-lg border border-line dark:border-line-dark bg-surface dark:bg-surface-dark p-3 shadow-dropdown-light dark:shadow-dropdown-dark">
      <p className="mb-1 text-xs font-semibold text-ink-primary dark:text-ink-primary-dark">{categoryName}</p>
      <p className="text-xs text-ink-secondary dark:text-ink-secondary-dark">{bookingCount} bookings</p>
      <p className="text-xs text-ink-secondary dark:text-ink-secondary-dark">₹{revenue.toLocaleString('en-IN')} revenue</p>
      <p className="text-xs text-ink-secondary dark:text-ink-secondary-dark">{growthRate >= 0 ? '+' : ''}{growthRate}% growth</p>
    </div>
  );
};

const CategoryPerformanceChart = ({ categories, loading }) => {
  const { isDark } = useTheme();
  const tokens = isDark ? darkTheme.colors : lightTheme.colors;
  const data = categories ?? [];

  return (
    <div className="rounded-card border border-line dark:border-line-dark bg-surface dark:bg-surface-dark p-6 shadow-card-light dark:shadow-card-dark transition-theme">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg bg-primary-subtle p-2 dark:bg-primary-dark-subtle">
          <BarChart3 className="text-primary dark:text-primary-dark" size={20} />
        </div>
        <h3 className="text-base font-semibold text-ink-primary dark:text-ink-primary-dark">Category Performance</h3>
      </div>

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : data.length === 0 ? (
        <div className="flex h-[300px] items-center justify-center text-sm text-ink-muted dark:text-ink-muted-dark">
          No bookings in this range
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical" margin={{ left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} />
            <XAxis type="number" tick={{ fontSize: 12, fill: tokens.text.muted }} />
            <YAxis
              dataKey="categoryName"
              type="category"
              tick={{ fontSize: 12, fill: tokens.text.muted }}
              width={110}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: tokens.surfaceSunken }} />
            <Bar dataKey="growthRate" radius={[0, 6, 6, 0]} name="Growth %">
              {data.map((entry) => (
                <Cell key={entry.categoryId} fill={growthColor(tokens, entry.growthRate)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

CategoryPerformanceChart.propTypes = {
  categories: PropTypes.array,
  loading: PropTypes.bool,
};

export default CategoryPerformanceChart;
