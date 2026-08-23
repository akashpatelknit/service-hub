import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { CalendarCheck, IndianRupee, Percent, Star, TrendingUp, Users, Wallet, XCircle } from 'lucide-react';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { VendorStatCard } from '@/components/vendor/VendorStatCard';
import { EarningsChart } from '@/components/vendor/EarningsChart';
import { BookingChart } from '@/components/vendor/BookingChart';
import { TimeRangeTabs } from '@/components/vendor/TimeRangeTabs';
import { ErrorState } from '@/components/vendor/ErrorState';
import { LoadingState } from '@/components/vendor/LoadingState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEarningsSummary } from '@/queries/useEarningsQueries';
import { formatCompactCurrency, formatCurrency, formatRangeDate } from '@/lib/format';
import type { EarningsRangeKey } from '@/api/types';
import { Route as RootRoute } from './__root';

const ALL_RANGES: EarningsRangeKey[] = ['7d', '30d', '3m', '6m', '1y'];

function EarningsPage() {
  const { data: earnings, isLoading, isError, refetch } = useEarningsSummary();
  const [range, setRange] = useState<EarningsRangeKey>('30d');

  return (
    <VendorPage returnTo="/app/earnings">
      <VendorPageHeader title="Earnings & Statistics" description="A deeper look at your revenue and performance." />

      {isLoading && <LoadingState rows={4} />}
      {isError && <ErrorState description="We couldn't load your earnings." onRetry={() => refetch()} />}

      {earnings && (
        <div className="space-y-6">
          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-secondary">Revenue</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
              <VendorStatCard label="Total Revenue" value={formatCurrency(earnings.totalRevenue)} icon={IndianRupee} />
              <VendorStatCard label="This Month" value={formatCurrency(earnings.thisMonth)} icon={TrendingUp} />
              <VendorStatCard label="Last Month" value={formatCurrency(earnings.lastMonth)} icon={TrendingUp} />
              <VendorStatCard label="Pending Payout" value={formatCurrency(earnings.pendingPayout)} icon={Wallet} />
              <VendorStatCard label="Paid Out" value={formatCurrency(earnings.paidOut)} icon={Wallet} />
            </div>
          </section>

          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
              <CardTitle className="text-base">Revenue Trend</CardTitle>
              <TimeRangeTabs ranges={ALL_RANGES} value={range} onChange={setRange} />
            </CardHeader>
            <CardContent className="pt-0">
              <EarningsChart data={earnings.revenueSeries[range]} range={range} />
            </CardContent>
          </Card>

          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-secondary">Booking Statistics</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <VendorStatCard label="Total Bookings" value={String(earnings.totalBookings)} icon={CalendarCheck} />
              <VendorStatCard label="Completed" value={String(earnings.completedBookings)} icon={CalendarCheck} />
              <VendorStatCard label="Cancelled" value={String(earnings.cancelledBookings)} icon={XCircle} />
              <VendorStatCard label="Conversion Rate" value={`${earnings.conversionRate}%`} icon={Percent} />
            </div>
          </section>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Booking Trend</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <BookingChart
                data={earnings.revenueSeries[range]}
                xKey="date"
                yKey="bookings"
                xFormatter={(v) => formatRangeDate(v, range)}
                tooltipLabel="Bookings"
              />
            </CardContent>
          </Card>

          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-secondary">Performance</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <VendorStatCard label="Avg. Order Value" value={formatCurrency(earnings.averageOrderValue)} icon={IndianRupee} />
              <VendorStatCard label="Avg. Rating" value={earnings.averageRating.toFixed(1)} icon={Star} />
              <VendorStatCard label="Cancellation Rate" value={`${earnings.cancellationRate}%`} icon={Percent} />
              <VendorStatCard label="Repeat Customers" value={String(earnings.repeatCustomers)} icon={Users} />
            </div>
          </section>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Service Performance</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <BookingChart
                data={earnings.servicePerformance}
                xKey="serviceName"
                yKey="revenue"
                yFormatter={formatCompactCurrency}
                tooltipLabel="Revenue"
                horizontal
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Monthly Comparison</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <BookingChart data={earnings.monthlyComparison} xKey="month" yKey="revenue" yFormatter={formatCompactCurrency} tooltipLabel="Revenue" />
            </CardContent>
          </Card>
        </div>
      )}
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/earnings',
  component: EarningsPage,
});
