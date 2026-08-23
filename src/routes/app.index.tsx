import { useMemo, useState } from 'react';
import { createRoute, Link } from '@tanstack/react-router';
import { parseISO } from 'date-fns';
import { CalendarCheck, CheckCircle2, IndianRupee } from 'lucide-react';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorStatCard, type StatTrend } from '@/components/vendor/VendorStatCard';
import { EarningsChart } from '@/components/vendor/EarningsChart';
import { TimeRangeTabs } from '@/components/vendor/TimeRangeTabs';
import { BookingCard } from '@/components/vendor/BookingCard';
import { ActivityTimeline } from '@/components/vendor/ActivityTimeline';
import { EmptyState } from '@/components/vendor/EmptyState';
import { LoadingState } from '@/components/vendor/LoadingState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useBookings } from '@/queries/useBookingQueries';
import { useActivityFeed, useEarningsSummary } from '@/queries/useEarningsQueries';
import { formatCurrency } from '@/lib/format';
import type { EarningsRangeKey, ServiceOrderStatus } from '@/api/types';
import { Route as RootRoute } from './__root';

const HOME_RANGES: EarningsRangeKey[] = ['7d', '30d', '3m', '1y'];

const OVERVIEW_STATUSES: { key: string; label: string; statuses: ServiceOrderStatus[] }[] = [
  { key: 'upcoming', label: 'Upcoming', statuses: ['pending', 'confirmed', 'assigned'] },
  { key: 'in-progress', label: 'In Progress', statuses: ['in-progress'] },
  { key: 'completed', label: 'Completed', statuses: ['completed'] },
  { key: 'cancelled', label: 'Cancelled', statuses: ['cancelled'] },
];

function HomeDashboardPage() {
  const { data: bookings, isLoading: bookingsLoading } = useBookings();
  const { data: earnings, isLoading: earningsLoading } = useEarningsSummary();
  const { data: activity, isLoading: activityLoading } = useActivityFeed();
  const [range, setRange] = useState<EarningsRangeKey>('30d');

  const completedBookings = useMemo(() => (bookings ?? []).filter((b) => b.status === 'completed'), [bookings]);
  const upcomingBookings = useMemo(
    () =>
      (bookings ?? [])
        .filter((b) => ['pending', 'confirmed', 'assigned'].includes(b.status))
        .sort((a, b) => parseISO(a.scheduledDate).getTime() - parseISO(b.scheduledDate).getTime())
        .slice(0, 4),
    [bookings],
  );

  const earningsTrend: { direction: StatTrend; pct: string } | null =
    earnings && earnings.lastMonth > 0
      ? {
          direction: earnings.thisMonth >= earnings.lastMonth ? 'positive' : 'negative',
          pct: (((earnings.thisMonth - earnings.lastMonth) / earnings.lastMonth) * 100).toFixed(1),
        }
      : null;

  return (
    <VendorPage returnTo="/app">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-ink-primary lg:text-2xl">Welcome back</h1>
        <p className="mt-1 text-sm text-ink-secondary">Here's what needs your attention today.</p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <VendorStatCard
          label="Total Earnings"
          value={earnings ? formatCurrency(earnings.thisMonth) : '—'}
          icon={IndianRupee}
          trend={earningsTrend ? { label: `${earningsTrend.direction === 'positive' ? '+' : ''}${earningsTrend.pct}% this month`, direction: earningsTrend.direction } : undefined}
        />
        <VendorStatCard
          label="Bookings"
          value={String(bookings?.length ?? 0)}
          icon={CalendarCheck}
          trend={{ label: `${upcomingBookings.length} upcoming`, direction: 'neutral' }}
        />
        <VendorStatCard label="Completed" value={String(completedBookings.length)} icon={CheckCircle2} trend={{ label: 'This month', direction: 'neutral' }} />
      </div>

      <Card className="mb-6">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <CardTitle className="text-base">Earnings Overview</CardTitle>
          <TimeRangeTabs ranges={HOME_RANGES} value={range} onChange={setRange} />
        </CardHeader>
        <CardContent className="pt-0">
          {earningsLoading ? <LoadingState rows={1} /> : earnings && <EarningsChart data={earnings.revenueSeries[range]} range={range} />}
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Booking Overview</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {OVERVIEW_STATUSES.map(({ key, label, statuses }) => {
              const count = (bookings ?? []).filter((b) => statuses.includes(b.status)).length;
              return (
                <div key={key} className="rounded-lg border border-line px-4 py-3">
                  <p className="text-2xl font-semibold tabular-nums text-ink-primary">{count}</p>
                  <p className="text-sm text-ink-secondary">{label}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Upcoming Bookings</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link to="/app/bookings">View All Bookings</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          {bookingsLoading && <LoadingState rows={2} />}
          {!bookingsLoading && upcomingBookings.length === 0 && (
            <EmptyState icon={CalendarCheck} title="No upcoming bookings" description="Your upcoming bookings will appear here." />
          )}
          {!bookingsLoading && upcomingBookings.map((booking) => <BookingCard key={booking._id} booking={booking} />)}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {activityLoading && <LoadingState rows={3} />}
          {!activityLoading && activity && <ActivityTimeline events={activity} />}
        </CardContent>
      </Card>
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app',
  component: HomeDashboardPage,
});
