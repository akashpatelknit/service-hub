import { useMemo, useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { CalendarCheck, Search } from 'lucide-react';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { BookingCard } from '@/components/vendor/BookingCard';
import { BookingTable } from '@/components/vendor/BookingTable';
import { EmptyState } from '@/components/vendor/EmptyState';
import { ErrorState } from '@/components/vendor/ErrorState';
import { LoadingState } from '@/components/vendor/LoadingState';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useBookings } from '@/queries/useBookingQueries';
import type { ServiceOrderStatus, VendorJob } from '@/api/types';
import { Route as RootRoute } from './__root';

type BookingTab = 'all' | 'upcoming' | 'in-progress' | 'completed' | 'cancelled';

const TAB_STATUSES: Record<BookingTab, ServiceOrderStatus[] | null> = {
  all: null,
  upcoming: ['pending', 'confirmed', 'assigned'],
  'in-progress': ['in-progress'],
  completed: ['completed'],
  cancelled: ['cancelled'],
};

function BookingsListPage() {
  const { data: bookings, isLoading, isError, refetch } = useBookings();
  const [tab, setTab] = useState<BookingTab>('all');
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const serviceOptions = useMemo(() => {
    const names = new Set<string>();
    (bookings ?? []).forEach((b) => b.items.forEach((item) => names.add(item.serviceNameSnapshot)));
    return Array.from(names);
  }, [bookings]);

  const filtered = useMemo(() => {
    const allowedStatuses = TAB_STATUSES[tab];
    return (bookings ?? []).filter((booking: VendorJob) => {
      if (allowedStatuses && !allowedStatuses.includes(booking.status)) return false;
      if (dateFilter && booking.scheduledDate.slice(0, 10) !== dateFilter) return false;
      if (serviceFilter !== 'all' && !booking.items.some((item) => item.serviceNameSnapshot === serviceFilter)) return false;
      if (search) {
        const q = search.toLowerCase();
        const matchesOrder = booking.orderNumber.toLowerCase().includes(q);
        const matchesService = booking.items.some((item) => item.serviceNameSnapshot.toLowerCase().includes(q));
        if (!matchesOrder && !matchesService) return false;
      }
      return true;
    });
  }, [bookings, tab, dateFilter, serviceFilter, search]);

  return (
    <VendorPage returnTo="/app/bookings">
      <VendorPageHeader title="Bookings" description="Manage your confirmed and in-progress jobs." />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={tab} onValueChange={(v) => setTab(v as BookingTab)}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="in-progress">In Progress</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          <Input placeholder="Search by order # or service" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="sm:w-40" />
        <Select value={serviceFilter} onValueChange={setServiceFilter}>
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="All services" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All services</SelectItem>
            {serviceOptions.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading && <LoadingState rows={4} />}
      {isError && <ErrorState description="We couldn't load your bookings." onRetry={() => refetch()} />}
      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState
          icon={CalendarCheck}
          title="No bookings yet"
          description="Your upcoming bookings will appear here."
        />
      )}
      {!isLoading && !isError && filtered.length > 0 && (
        <>
          <div className="hidden lg:block">
            <BookingTable bookings={filtered} />
          </div>
          <div className="space-y-3 lg:hidden">
            {filtered.map((booking) => (
              <BookingCard key={booking._id} booking={booking} />
            ))}
          </div>
        </>
      )}
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/bookings',
  component: BookingsListPage,
});
