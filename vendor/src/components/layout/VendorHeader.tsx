import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { Bell, LogOut, User as UserIcon } from 'lucide-react';
import { Logo } from './Logo';
import { AvailabilityToggle } from './AvailabilityToggle';
import { VendorStatusBadge } from '@/components/vendor/VendorStatusBadge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { useAuthStore } from '@/store/authStore';
import { useLogout } from '@/queries/useAuthQueries';
import { useNotifications } from '@/queries/useEarningsQueries';

function initials(firstName?: string, lastName?: string) {
  return `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase() || 'V';
}

export function VendorHeader() {
  const vendor = useAuthStore((state) => state.vendor);
  const logout = useLogout();
  const navigate = useNavigate();
  const { data: notifications } = useNotifications();
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const unreadCount = notifications?.filter((n) => !n.read).length ?? 0;
  const businessName = vendor ? `${vendor.firstName ?? ''} ${vendor.lastName ?? ''}`.trim() || 'Vendor' : 'Vendor';

  function handleLogout() {
    setMenuOpen(false);
    logout.mutate(undefined, { onSuccess: () => navigate({ to: '/login' }) });
  }

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card">
      <div className="flex h-16 items-center justify-between gap-3 px-4 lg:px-6">
        <div className="flex items-center gap-3 lg:hidden">
          <Link to="/app" className="flex items-center">
            <Logo />
          </Link>
        </div>

        <div className="hidden min-w-0 flex-col lg:flex">
          <span className="truncate text-sm font-semibold text-ink-primary">{businessName}</span>
          {vendor && <VendorStatusBadge status={vendor.status} className="w-fit" />}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <AvailabilityToggle />
          </div>

          <Popover open={notifOpen} onOpenChange={setNotifOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                <Bell className="size-5" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex size-2 rounded-full bg-danger" />
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80">
              <div className="border-b border-line px-4 py-3">
                <p className="text-sm font-medium text-ink-primary">Notifications</p>
              </div>
              <ul className="max-h-80 overflow-y-auto">
                {(notifications ?? []).length === 0 && <li className="px-4 py-6 text-center text-sm text-ink-secondary">You're all caught up.</li>}
                {(notifications ?? []).map((notif) => (
                  <li key={notif.id} className="border-b border-line px-4 py-3 last:border-b-0">
                    <p className="text-sm font-medium text-ink-primary">{notif.title}</p>
                    <p className="text-sm text-ink-secondary">{notif.description}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{formatDistanceToNow(parseISO(notif.timestamp), { addSuffix: true })}</p>
                  </li>
                ))}
              </ul>
            </PopoverContent>
          </Popover>

          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <button type="button" className="rounded-full" aria-label="Account menu">
                <Avatar className="size-9">
                  <AvatarFallback>{initials(vendor?.firstName, vendor?.lastName)}</AvatarFallback>
                </Avatar>
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-56 p-1">
              <div className="px-3 py-2">
                <p className="truncate text-sm font-medium text-ink-primary">{businessName}</p>
                <p className="truncate text-xs text-ink-secondary">{vendor?.email ?? vendor?.phoneNumber}</p>
              </div>
              <Separator />
              <Link
                to="/app/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-sm px-3 py-2 text-sm text-ink-primary hover:bg-surface-hover"
              >
                <UserIcon className="size-4" />
                Profile
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left text-sm text-danger hover:bg-danger-subtle"
              >
                <LogOut className="size-4" />
                Log out
              </button>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}
