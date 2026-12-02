import type { VendorStatus } from '@/api/types';
import { cn } from '@/lib/utils';

const STATUS_CONFIG: Record<VendorStatus, { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-status-active-bg text-status-active-text border-status-active-border' },
  pending: { label: 'Pending', className: 'bg-status-pending-bg text-status-pending-text border-status-pending-border' },
  blocked: { label: 'Blocked', className: 'bg-status-inactive-bg text-status-inactive-text border-status-inactive-border' },
  suspended: { label: 'Suspended', className: 'bg-status-inactive-bg text-status-inactive-text border-status-inactive-border' },
};

export function VendorStatusBadge({ status, className }: { status: VendorStatus; className?: string }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold', config.className, className)}>
      {config.label}
    </span>
  );
}
