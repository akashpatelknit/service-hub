import PropTypes from 'prop-types';
import KeyMetricsRow from './KeyMetricsRow';
import ActionNeededRow from './ActionNeededRow';
import RevenueTrendChart from './RevenueTrendChart';
import CategoryPerformanceChart from './CategoryPerformanceChart';
import RecentActivityTable from './RecentActivityTable';
import {
  useDashboardSummary,
  useRevenueTrend,
  useCategoryPerformance,
  useActionNeeded,
  useRecentActivity,
} from '../hooks/useDashboardOverview';

const DashboardOverviewScreen = ({ dateFrom, dateTo }) => {
  const rangeParams = { dateFrom, dateTo };

  const { data: summary, isLoading: summaryLoading } = useDashboardSummary(rangeParams);
  const { data: revenueTrend, isLoading: revenueTrendLoading } = useRevenueTrend(rangeParams);
  const { data: categoryPerformance, isLoading: categoryLoading } = useCategoryPerformance(rangeParams);
  const { data: actionNeeded, isLoading: actionNeededLoading } = useActionNeeded();
  const { data: recentActivity, isLoading: recentActivityLoading } = useRecentActivity({ limit: 10 });

  return (
    <div className="flex w-full flex-col gap-6">
      <KeyMetricsRow summary={summary} loading={summaryLoading} />

      <ActionNeededRow actionNeeded={actionNeeded} loading={actionNeededLoading} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RevenueTrendChart data={revenueTrend} loading={revenueTrendLoading} />
        <CategoryPerformanceChart categories={categoryPerformance?.categories} loading={categoryLoading} />
      </div>

      <div>
        <h2 className="mb-3 text-base font-semibold text-ink-primary dark:text-ink-primary-dark">Recent Activity</h2>
        <RecentActivityTable items={recentActivity?.items} loading={recentActivityLoading} />
      </div>
    </div>
  );
};

DashboardOverviewScreen.propTypes = {
  dateFrom: PropTypes.string.isRequired,
  dateTo: PropTypes.string.isRequired,
};

export default DashboardOverviewScreen;
