import type { ServiceOfferRequestStatus } from '@/api/types';
import { cn } from '@/lib/utils';

const STATUS_CONFIG: Record<ServiceOfferRequestStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-status-pending-bg text-status-pending-text border-status-pending-border' },
  approved: { label: 'Approved', className: 'bg-status-active-bg text-status-active-text border-status-active-border' },
  rejected: { label: 'Rejected', className: 'bg-status-inactive-bg text-status-inactive-text border-status-inactive-border' },
};

export function ServiceOfferRequestStatusBadge({ status, className }: { status: ServiceOfferRequestStatus; className?: string }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold', config.className, className)}>
      {config.label}
    </span>
  );
}
