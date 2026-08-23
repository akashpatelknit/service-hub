import type { LucideIcon } from 'lucide-react';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export type StatTrend = 'positive' | 'negative' | 'neutral';

interface VendorStatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: { label: string; direction: StatTrend };
}

const TREND_STYLES: Record<StatTrend, { icon: typeof TrendingUp; className: string }> = {
  positive: { icon: TrendingUp, className: 'text-status-active-text' },
  negative: { icon: TrendingDown, className: 'text-status-inactive-text' },
  neutral: { icon: Minus, className: 'text-ink-muted' },
};

/** The one stat-tile shape used everywhere numbers are surfaced (Home top row, Earnings page) — primary value + label + icon + optional trend, built on the existing Card primitive. */
export function VendorStatCard({ label, value, icon: Icon, trend }: VendorStatCardProps) {
  const trendStyle = trend ? TREND_STYLES[trend.direction] : null;
  const TrendIcon = trendStyle?.icon;

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-ink-secondary">{label}</span>
          <div className="flex size-9 items-center justify-center rounded-md bg-primary-subtle">
            <Icon className="size-4 text-primary-subtle-text" />
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-semibold tabular-nums text-ink-primary">{value}</p>
          {trend && TrendIcon && (
            <p className={cn('flex items-center gap-1 text-xs font-medium', trendStyle?.className)}>
              <TrendIcon className="size-3.5" />
              {trend.label}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
