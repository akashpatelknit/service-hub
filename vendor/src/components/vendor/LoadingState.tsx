import { cn } from '@/lib/utils';

/** A row of pulsing skeleton blocks — used as the loading branch for lists/tables/cards across the vendor portal. */
export function LoadingState({ rows = 3, className }: { rows?: number; className?: string }) {
  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-lg bg-muted" />
      ))}
    </div>
  );
}
