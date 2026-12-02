import { formatDistanceToNow, parseISO } from 'date-fns';
import { CalendarCheck2, CircleX, Inbox, IndianRupee, PackageCheck } from 'lucide-react';
import type { ActivityEvent, ActivityEventType } from '@/api/types';
import { cn } from '@/lib/utils';

const EVENT_CONFIG: Record<ActivityEventType, { icon: typeof Inbox; className: string }> = {
  request_received: { icon: Inbox, className: 'bg-secondary-subtle text-secondary-subtle-text' },
  booking_accepted: { icon: CalendarCheck2, className: 'bg-status-active-bg text-status-active-text' },
  payment_received: { icon: IndianRupee, className: 'bg-primary-subtle text-primary-subtle-text' },
  booking_completed: { icon: PackageCheck, className: 'bg-status-active-bg text-status-active-text' },
  customer_cancelled: { icon: CircleX, className: 'bg-status-inactive-bg text-status-inactive-text' },
};

/** Secondary, lower-priority section on Home — a light vertical timeline, not a data table. */
export function ActivityTimeline({ events }: { events: ActivityEvent[] }) {
  return (
    <ul className="space-y-4">
      {events.map((event) => {
        const config = EVENT_CONFIG[event.type];
        const Icon = config.icon;
        return (
          <li key={event.id} className="flex items-start gap-3">
            <div className={cn('flex size-8 shrink-0 items-center justify-center rounded-full', config.className)}>
              <Icon className="size-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink-primary">{event.title}</p>
              <p className="text-sm text-ink-secondary">{event.description}</p>
            </div>
            <span className="shrink-0 text-xs text-ink-muted">{formatDistanceToNow(parseISO(event.timestamp), { addSuffix: true })}</span>
          </li>
        );
      })}
    </ul>
  );
}
