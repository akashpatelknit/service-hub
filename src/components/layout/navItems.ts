import { CalendarCheck, ClipboardList, LayoutDashboard, User, Wallet, Wrench } from 'lucide-react';

/** Single source of truth for the vendor's 6 primary sections — consumed by both VendorSidebar (desktop) and VendorBottomNav (mobile) so the two never drift. */
export const VENDOR_NAV_ITEMS = [
  { to: '/app', label: 'Home', icon: LayoutDashboard },
  { to: '/app/requests', label: 'Request Service', icon: ClipboardList },
  { to: '/app/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/app/services', label: 'Services', icon: Wrench },
  { to: '/app/earnings', label: 'Earnings', icon: Wallet },
  { to: '/app/profile', label: 'Profile', icon: User },
] as const;
