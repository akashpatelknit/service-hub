import { Link, useRouterState } from '@tanstack/react-router';
import { Logo } from './Logo';
import { VENDOR_NAV_ITEMS } from './navItems';
import { cn } from '@/lib/utils';

export const SIDEBAR_WIDTH = 'w-60';

function isNavItemActive(pathname: string, to: string) {
  return to === '/app' ? pathname === '/app' : pathname === to || pathname.startsWith(`${to}/`);
}

/** Desktop-only fixed rail (see VendorLayout for the lg:pl offset that makes room for it). Hidden below `lg` — VendorBottomNav covers mobile/tablet instead. */
export function VendorSidebar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <aside className={cn('fixed inset-y-0 left-0 z-20 hidden flex-col border-r border-border bg-card lg:flex', SIDEBAR_WIDTH)}>
      <div className="flex h-16 items-center px-5">
        <Link to="/app" className="flex items-center">
          <Logo />
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-2">
        {VENDOR_NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = isNavItemActive(pathname, to);
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive ? 'bg-primary-subtle text-primary-subtle-text' : 'text-ink-secondary hover:bg-surface-hover hover:text-ink-primary',
              )}
            >
              <Icon className="size-4 shrink-0" strokeWidth={isActive ? 2.5 : 2} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
