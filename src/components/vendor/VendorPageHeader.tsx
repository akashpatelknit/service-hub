import type { ReactNode } from 'react';

interface VendorPageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

/** Consistent title/description/action row used at the top of every /app/* page below Home. */
export function VendorPageHeader({ title, description, action }: VendorPageHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold text-ink-primary lg:text-2xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-ink-secondary">{description}</p>}
      </div>
      {action}
    </div>
  );
}
