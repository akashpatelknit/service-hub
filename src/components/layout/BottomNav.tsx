import { Link, useRouterState } from '@tanstack/react-router';
import { Briefcase, User, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const TABS = [
  { to: '/app/jobs', label: 'Jobs', icon: Briefcase },
  { to: '/app/wallet', label: 'Wallet', icon: Wallet },
  { to: '/app/profile', label: 'Profile', icon: User },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="mx-auto flex max-w-lg items-stretch">
        {TABS.map(({ to, label, icon: Icon }) => {
          const isActive = pathname === to || pathname.startsWith(`${to}/`);
          return (
            <Link
              key={to}
              to={to}
              className={cn('flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-medium', isActive ? 'text-primary' : 'text-ink-secondary')}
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
