import { Loader2, Send } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { CatalogTargetSummary } from '@/api/types';

interface AvailableServiceCardProps {
  target: CatalogTargetSummary;
  onRequest: (target: CatalogTargetSummary) => void;
  isRequesting?: boolean;
}

export function AvailableServiceCard({ target, onRequest, isRequesting }: AvailableServiceCardProps) {
  const isCategory = target.targetType === 'category';

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="font-medium text-ink-primary">{target.name}</p>
            <span
              className={
                isCategory
                  ? 'shrink-0 rounded-md border border-primary-subtle-border bg-primary-subtle px-2 py-0.5 text-xs font-semibold text-primary-subtle-text'
                  : 'shrink-0 rounded-md border border-line bg-muted px-2 py-0.5 text-xs font-semibold text-ink-secondary'
              }
            >
              {isCategory ? 'Category' : 'Subcategory'}
            </span>
          </div>
          {target.category?.name && <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">{target.category.name}</p>}
        </div>

        {target.description && <p className="line-clamp-2 text-sm text-ink-secondary">{target.description}</p>}

        {isCategory && <p className="text-xs text-ink-muted">Covers every subcategory and service under {target.name}.</p>}

        <Button size="sm" onClick={() => onRequest(target)} disabled={isRequesting}>
          {isRequesting ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
          Request
        </Button>
      </CardContent>
    </Card>
  );
}
