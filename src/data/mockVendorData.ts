import { format, subDays, subMonths } from 'date-fns';
import type { ActivityEvent, EarningsRangeKey, EarningsSummary, RevenuePoint, VendorNotification, VendorService } from '@/api/types';

/**
 * Realistic mock data for the vendor portal's non-live sections (Services, Earnings
 * detail, Home's activity feed) — see the "Services, Earnings" block in api/types.ts
 * for why these have no live backend endpoint this app consumes yet. Modeled on an
 * events & catering vendor business so every section reads as one coherent company
 * rather than an unrelated grab-bag of service categories.
 */

const today = new Date();
const iso = (d: Date) => d.toISOString();
const dateOnly = (d: Date) => format(d, 'yyyy-MM-dd');

// ---------- Services ----------

export const mockServices: VendorService[] = [
  {
    id: 'svc_1',
    name: 'Wedding Catering Package',
    category: 'Catering',
    description: 'Full-service wedding catering with customizable multi-cuisine menus, live counters, and trained service staff.',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80',
    startingPrice: 800,
    pricingType: 'per-guest',
    bookingsCount: 34,
    status: 'active',
    availability: 'Weekends & weekdays, 15 days advance booking',
    addons: [
      { name: 'Live chaat counter', price: 2000 },
      { name: 'Dessert station', price: 1000 },
      { name: 'Mocktail bar', price: 3000 },
    ],
    terms: '50% advance to confirm booking. Final guest count due 3 days before the event.',
  },
  {
    id: 'svc_2',
    name: 'Corporate Event Catering',
    category: 'Catering',
    description: 'Buffet and boxed-meal catering for office events, meetings, and corporate celebrations.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    startingPrice: 350,
    pricingType: 'per-guest',
    bookingsCount: 51,
    status: 'active',
    availability: 'Weekdays, same-week booking accepted',
    addons: [{ name: 'Eco-friendly packaging', price: 1000 }],
    terms: 'Invoicing available for registered businesses. 24-hour cancellation notice required.',
  },
  {
    id: 'svc_3',
    name: 'Birthday & House Party Catering',
    category: 'Catering',
    description: 'Fun, customizable party menus for birthdays and house gatherings, kid-friendly options included.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
    startingPrice: 300,
    pricingType: 'per-guest',
    bookingsCount: 22,
    status: 'active',
    availability: 'All days, 5 days advance booking',
    addons: [{ name: 'Cake table setup', price: 800 }],
    terms: '30% advance to confirm booking.',
  },
  {
    id: 'svc_4',
    name: 'Event Decoration',
    category: 'Events',
    description: 'Theme-based decor for weddings, birthdays, and baby showers — balloon arches, floral setups, lighting.',
    image: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&q=80',
    startingPrice: 5000,
    pricingType: 'fixed',
    bookingsCount: 18,
    status: 'active',
    availability: 'Weekends preferred, 7 days advance booking',
    addons: [{ name: 'Balloon arch', price: 2500 }, { name: 'Fairy light backdrop', price: 1800 }],
    terms: 'Site visit required before final quote for venues outside Gurugram.',
  },
  {
    id: 'svc_5',
    name: 'Live Counter Add-on Service',
    category: 'Catering',
    description: 'Standalone live cooking counters (chaat, pasta, dosa) that can be added to any event catering order.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    startingPrice: 2000,
    pricingType: 'fixed',
    bookingsCount: 9,
    status: 'inactive',
    availability: 'Currently paused — chef unavailable',
    addons: [],
    terms: 'Requires a dedicated counter setup area of at least 6x4 ft.',
  },
  {
    id: 'svc_6',
    name: 'High Tea Service',
    category: 'Catering',
    description: 'Elegant high tea spreads for baby showers, kitty parties, and small get-togethers.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    startingPrice: 250,
    pricingType: 'per-guest',
    bookingsCount: 14,
    status: 'inactive',
    availability: 'Seasonal — resumes October',
    addons: [],
    terms: 'Minimum order of 15 guests.',
  },
];

// ---------- Earnings ----------

function generateRevenueSeries(count: number, stepDays: number, base: number, amplitude: number): RevenuePoint[] {
  const points: RevenuePoint[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = subDays(today, i * stepDays);
    // Deterministic smooth wave instead of Math.random — stable across renders/reloads.
    const wave = Math.sin(i * 0.6) * amplitude + Math.cos(i * 0.3) * (amplitude * 0.4);
    const revenue = Math.max(0, Math.round(base + wave));
    const bookings = Math.max(0, Math.round(revenue / 1400 + Math.sin(i * 0.5)));
    points.push({ date: dateOnly(d), revenue, bookings });
  }
  return points;
}

const revenueSeries: Record<EarningsRangeKey, RevenuePoint[]> = {
  '7d': generateRevenueSeries(7, 1, 6500, 2200),
  '30d': generateRevenueSeries(30, 1, 6800, 2600),
  '3m': generateRevenueSeries(13, 7, 45000, 12000),
  '6m': generateRevenueSeries(26, 7, 47000, 14000),
  '1y': generateRevenueSeries(12, 30, 190000, 55000),
};

export const mockEarnings: EarningsSummary = {
  totalRevenue: 1284500,
  thisMonth: 148250,
  lastMonth: 131800,
  pendingPayout: 24600,
  paidOut: 1259900,
  totalBookings: 214,
  completedBookings: 187,
  cancelledBookings: 11,
  conversionRate: 78.4,
  averageOrderValue: 6002,
  averageRating: 4.7,
  cancellationRate: 5.1,
  repeatCustomers: 62,
  monthlyComparison: Array.from({ length: 6 }).map((_, i) => {
    const d = subMonths(today, 5 - i);
    return { month: format(d, 'MMM'), revenue: Math.round(120000 + Math.sin(i) * 25000 + i * 6000) };
  }),
  servicePerformance: [
    { serviceName: 'Wedding Catering Package', revenue: 512000, bookings: 34 },
    { serviceName: 'Corporate Event Catering', revenue: 318000, bookings: 51 },
    { serviceName: 'Event Decoration', revenue: 210000, bookings: 18 },
    { serviceName: 'Birthday & House Party Catering', revenue: 156000, bookings: 22 },
    { serviceName: 'High Tea Service', revenue: 42000, bookings: 14 },
  ],
  revenueSeries,
};

// ---------- Activity ----------

export const mockActivity: ActivityEvent[] = [
  {
    id: 'act_1',
    type: 'request_received',
    title: 'New service request',
    description: 'Rahul Sharma requested Wedding Catering for Aug 25.',
    timestamp: iso(subDays(today, 0)),
  },
  {
    id: 'act_2',
    type: 'payment_received',
    title: 'Payment received',
    description: '₹6,000 advance received for Anniversary Dinner Catering.',
    timestamp: iso(subDays(today, 1)),
  },
  {
    id: 'act_3',
    type: 'booking_accepted',
    title: 'Booking accepted',
    description: 'You accepted the Anniversary Dinner Catering request from Sneha Reddy.',
    timestamp: iso(subDays(today, 3)),
  },
  {
    id: 'act_4',
    type: 'booking_completed',
    title: 'Booking completed',
    description: 'Office Diwali Party Catering for Techniq Solutions marked completed.',
    timestamp: iso(subDays(today, 4)),
  },
  {
    id: 'act_5',
    type: 'customer_cancelled',
    title: 'Booking cancelled',
    description: 'Anjali Verma cancelled the Baby Shower Decor & Catering booking.',
    timestamp: iso(subDays(today, 5)),
  },
  {
    id: 'act_6',
    type: 'payment_received',
    title: 'Payout processed',
    description: '₹18,400 payout transferred to your linked bank account.',
    timestamp: iso(subDays(today, 7)),
  },
];

// ---------- Notifications ----------

export const mockNotifications: VendorNotification[] = [
  {
    id: 'notif_1',
    title: 'New service request',
    description: 'Rahul Sharma requested Wedding Catering for Aug 25.',
    timestamp: iso(subDays(today, 0)),
    read: false,
  },
  {
    id: 'notif_2',
    title: 'New service request',
    description: 'Priya Mehta requested Corporate Lunch Catering for Aug 26.',
    timestamp: iso(subDays(today, 0)),
    read: false,
  },
  {
    id: 'notif_3',
    title: 'Payment received',
    description: '₹6,000 advance received for Anniversary Dinner Catering.',
    timestamp: iso(subDays(today, 1)),
    read: false,
  },
  {
    id: 'notif_4',
    title: 'Booking reminder',
    description: 'Office Diwali Party Catering starts tomorrow at 7:00 PM.',
    timestamp: iso(subDays(today, 2)),
    read: true,
  },
];
