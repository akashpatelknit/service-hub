import { format, parseISO } from 'date-fns';
import { Link } from '@tanstack/react-router';
import type { VendorJob } from '@/api/types';
import { formatCurrency } from '@/lib/format';
import { BookingStatusBadge } from './BookingStatusBadge';

/** Desktop-only list representation — wrapped in its own overflow-x-auto container so a wide table never causes page-level horizontal scroll. Mobile uses BookingCard instead (see app.bookings.index.tsx). */
export function BookingTable({ bookings }: { bookings: VendorJob[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-line bg-surface-sunken text-xs font-medium uppercase tracking-wide text-ink-secondary">
          <tr>
            <th className="px-4 py-3">Booking</th>
            <th className="px-4 py-3">Service</th>
            <th className="px-4 py-3">Date &amp; Time</th>
            <th className="px-4 py-3">Location</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {bookings.map((booking) => (
            <tr key={booking._id} className="hover:bg-surface-hover">
              <td className="px-4 py-3 font-medium text-ink-primary">#{booking.orderNumber}</td>
              <td className="px-4 py-3 text-ink-secondary">{booking.items[0]?.serviceNameSnapshot ?? '—'}</td>
              <td className="px-4 py-3 text-ink-secondary">
                {format(parseISO(booking.scheduledDate), 'MMM d, yyyy')} · {booking.scheduledSlot}
              </td>
              <td className="px-4 py-3 text-ink-secondary">{booking.addressSnapshot.city}</td>
              <td className="px-4 py-3 font-medium text-ink-primary">{formatCurrency(booking.totalAmount)}</td>
              <td className="px-4 py-3">
                <BookingStatusBadge status={booking.status} />
              </td>
              <td className="px-4 py-3 text-right">
                <Link to="/app/bookings/$orderNumber" params={{ orderNumber: booking.orderNumber }} className="text-sm font-medium text-ink-link hover:underline">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
