import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

/** Reused by every page's error branch — never let a failed query fall through to a blank page. */
export function ErrorState({ title = 'Something went wrong', description = 'We couldn’t load this. Please try again.', onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-danger-subtle-border bg-danger-subtle px-6 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-card">
        <AlertTriangle className="size-6 text-danger" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-danger-subtle-text">{title}</p>
        <p className="text-sm text-ink-secondary">{description}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
