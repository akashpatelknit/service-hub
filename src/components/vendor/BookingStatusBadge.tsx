import type { ServiceOrderStatus } from '@/api/types';
import { cn } from '@/lib/utils';

const STATUS_CONFIG: Record<ServiceOrderStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-status-pending-bg text-status-pending-text border-status-pending-border' },
  confirmed: { label: 'Confirmed', className: 'bg-secondary-subtle text-secondary-subtle-text border-secondary-subtle-border' },
  assigned: { label: 'Assigned', className: 'bg-secondary-subtle text-secondary-subtle-text border-secondary-subtle-border' },
  'in-progress': { label: 'In Progress', className: 'bg-warning-subtle text-warning-subtle-text border-warning-subtle-border' },
  completed: { label: 'Completed', className: 'bg-status-active-bg text-status-active-text border-status-active-border' },
  cancelled: { label: 'Cancelled', className: 'bg-status-inactive-bg text-status-inactive-text border-status-inactive-border' },
};

export function BookingStatusBadge({ status, className }: { status: ServiceOrderStatus; className?: string }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold', config.className, className)}>
      {config.label}
    </span>
  );
}
