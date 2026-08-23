import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface BookingChartProps<T> {
  data: T[];
  xKey: keyof T & string;
  yKey: keyof T & string;
  xFormatter?: (value: string) => string;
  yFormatter?: (value: number) => string;
  tooltipLabel?: string;
  horizontal?: boolean;
}

/**
 * Generic single-series bar chart — reused for booking-count trend, per-service
 * performance, and monthly revenue comparison (see app.earnings.tsx). Kept plain to
 * match EarningsChart's restraint. Generic over T so any {x, y} shaped dataset
 * (RevenuePoint, per-service, per-month) can be passed without a shared
 * index-signature type.
 *
 * XAxis/YAxis are always rendered as exactly one direct-child pair each — recharts
 * collects axes via a children traversal keyed on element type, and swapping between
 * two different conditionally-rendered XAxis/YAxis branches (even wrapped in a
 * Fragment) made it fail to register either axis, collapsing every bar but one to
 * zero size. Toggling `type`/`dataKey` on a single fixed pair avoids that.
 */
export function BookingChart<T>({ data, xKey, yKey, xFormatter, yFormatter, tooltipLabel, horizontal }: BookingChartProps<T>) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={horizontal} horizontal={!horizontal} />
          <XAxis
            type={horizontal ? 'number' : 'category'}
            dataKey={horizontal ? undefined : xKey}
            tickFormatter={(horizontal ? yFormatter : xFormatter) as (value: string | number) => string}
            tick={{ fill: 'hsl(var(--sh-ink-secondary))', fontSize: 11 }}
            axisLine={horizontal ? false : { stroke: 'hsl(var(--border))' }}
            tickLine={false}
          />
          <YAxis
            type={horizontal ? 'category' : 'number'}
            dataKey={horizontal ? xKey : undefined}
            tickFormatter={(horizontal ? xFormatter : yFormatter) as (value: string | number) => string}
            tick={{ fill: 'hsl(var(--sh-ink-secondary))', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={horizontal ? 140 : 48}
          />
          <Tooltip
            formatter={(value: number) => [yFormatter ? yFormatter(value) : value, tooltipLabel ?? yKey]}
            labelFormatter={(label: string) => (xFormatter ? xFormatter(label) : label)}
            contentStyle={{
              borderRadius: 8,
              border: '1px solid hsl(var(--border))',
              background: 'hsl(var(--card))',
              fontSize: 12,
            }}
          />
          <Bar dataKey={yKey} fill="hsl(var(--secondary))" radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
