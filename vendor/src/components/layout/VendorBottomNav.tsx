import { Link, useRouterState } from '@tanstack/react-router';
import { VENDOR_NAV_ITEMS } from './navItems';
import { cn } from '@/lib/utils';

function isNavItemActive(pathname: string, to: string) {
  return to === '/app' ? pathname === '/app' : pathname === to || pathname.startsWith(`${to}/`);
}

/** Mobile/tablet-only (hidden at `lg`, where VendorSidebar takes over). All 6 sections fit as short single-word labels without wrapping at typical phone widths. */
export function VendorBottomNav() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-lg items-stretch">
        {VENDOR_NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = isNavItemActive(pathname, to);
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium',
                isActive ? 'text-primary' : 'text-ink-secondary',
              )}
            >
              <Icon className="size-5" strokeWidth={isActive ? 2.5 : 2} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
