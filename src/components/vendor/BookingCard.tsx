import { format, parseISO } from 'date-fns';
import { Link } from '@tanstack/react-router';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookingStatusBadge } from './BookingStatusBadge';
import type { VendorJob } from '@/api/types';
import { formatCurrency } from '@/lib/format';

/** VendorJob (the real order model) carries no customer name/phone/email today — the order number stands in as the identifier rather than fabricating contact info that isn't actually live. */
export function BookingCard({ booking }: { booking: VendorJob }) {
  const primaryItem = booking.items[0];

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-medium text-ink-primary">{primaryItem?.serviceNameSnapshot ?? 'Service'}</p>
            <p className="text-sm text-ink-secondary">Order #{booking.orderNumber}</p>
          </div>
          <BookingStatusBadge status={booking.status} />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5" />
            {format(parseISO(booking.scheduledDate), 'MMM d, yyyy')}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {booking.scheduledSlot}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5" />
            {booking.addressSnapshot.city}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink-primary">{formatCurrency(booking.totalAmount)}</span>
          <Button variant="outline" size="sm" asChild>
            <Link to="/app/bookings/$orderNumber" params={{ orderNumber: booking.orderNumber }}>
              View
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
