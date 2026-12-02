import PropTypes from 'prop-types';
import { IndianRupee, CalendarCheck, Users, ShieldCheck } from 'lucide-react';
import { StatCard } from '@/components/ds';

const formatCurrency = (value) => `₹${Number(value ?? 0).toLocaleString('en-IN')}`;
const formatCount = (value) => Number(value ?? 0).toLocaleString('en-IN');

const changeTag = (changePercent) => {
  if (changePercent === null || changePercent === undefined) return null;
  const arrow = changePercent >= 0 ? '▲' : '▼';
  return `${arrow} ${Math.abs(changePercent)}%`;
};

const METRICS = [
  { key: 'revenue', label: 'Total Revenue', icon: <IndianRupee />, tone: 'brand', format: formatCurrency },
  { key: 'bookings', label: 'Total Bookings', icon: <CalendarCheck />, tone: 'purple', format: formatCount },
  { key: 'activeUsers', label: 'Active Users', icon: <Users />, tone: 'info', format: formatCount },
  { key: 'verifiedVendors', label: 'Verified Vendors', icon: <ShieldCheck />, tone: 'success', format: formatCount },
];

const KeyMetricsRow = ({ summary, loading }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {METRICS.map((metric) => {
      const metricData = summary?.[metric.key];
      return (
        <StatCard
          key={metric.key}
          icon={metric.icon}
          label={metric.label}
          value={metricData ? metric.format(metricData.value) : '—'}
          tone={metric.tone}
          tag={changeTag(metricData?.changePercent)}
          caption="vs previous period"
          loading={loading}
        />
      );
    })}
  </div>
);

KeyMetricsRow.propTypes = {
  summary: PropTypes.object,
  loading: PropTypes.bool,
};

export default KeyMetricsRow;
