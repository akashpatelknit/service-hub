import { Link } from '@tanstack/react-router';
import { AvailabilityToggle } from './AvailabilityToggle';
import { Logo } from './Logo';

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card">
      <div className="flex items-center justify-between px-4 py-3">
        <Link to="/app/jobs" className="flex items-center">
          <Logo />
        </Link>
        <AvailabilityToggle />
      </div>
    </header>
  );
}
