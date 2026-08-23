import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { EarningsRangeKey, RevenuePoint } from '@/api/types';
import { formatCompactCurrency, formatCurrency, formatRangeDate } from '@/lib/format';

function ChartTooltip({ active, payload, range }: { active?: boolean; payload?: { payload: RevenuePoint }[]; range: EarningsRangeKey }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-md border border-line bg-card px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-ink-primary">{formatRangeDate(point.date, range)}</p>
      <p className="text-ink-secondary">{formatCurrency(point.revenue)} revenue</p>
      <p className="text-ink-secondary">{point.bookings} bookings</p>
    </div>
  );
}

/** Revenue-over-time area chart. Kept deliberately plain (single series, light grid, no decoration) per the "clean, not overly analytical" brief. */
export function EarningsChart({ data, range }: { data: RevenuePoint[]; range: EarningsRangeKey }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="earningsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.25} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(v: string) => formatRangeDate(v, range)}
            tick={{ fill: 'hsl(var(--sh-ink-secondary))', fontSize: 11 }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
            tickLine={false}
            minTickGap={24}
          />
          <YAxis
            tickFormatter={(v: number) => formatCompactCurrency(v)}
            tick={{ fill: 'hsl(var(--sh-ink-secondary))', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip content={<ChartTooltip range={range} />} />
          <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#earningsFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
