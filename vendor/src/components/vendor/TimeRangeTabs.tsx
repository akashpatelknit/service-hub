import type { EarningsRangeKey } from '@/api/types';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const RANGE_LABELS: Record<EarningsRangeKey, string> = {
  '7d': '7 Days',
  '30d': '30 Days',
  '3m': '3 Months',
  '6m': '6 Months',
  '1y': '1 Year',
};

interface TimeRangeTabsProps {
  ranges: EarningsRangeKey[];
  value: EarningsRangeKey;
  onChange: (range: EarningsRangeKey) => void;
}

/** Shared time-filter control for EarningsChart/BookingChart — which ranges are offered varies by page (Home shows fewer than the full Earnings page). */
export function TimeRangeTabs({ ranges, value, onChange }: TimeRangeTabsProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as EarningsRangeKey)}>
      <TabsList>
        {ranges.map((range) => (
          <TabsTrigger key={range} value={range}>
            {RANGE_LABELS[range]}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
