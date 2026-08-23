import { Link } from '@tanstack/react-router';
import { Pencil } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import type { VendorService } from '@/api/types';
import { formatCurrency } from '@/lib/format';

const PRICING_LABEL: Record<VendorService['pricingType'], string> = {
  fixed: 'fixed',
  hourly: '/hr',
  'per-guest': '/guest',
  'per-unit': '/unit',
};

interface ServiceCardProps {
  service: VendorService;
  onToggleStatus: (service: VendorService) => void;
}

export function ServiceCard({ service, onToggleStatus }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden">
      <img src={service.image} alt="" className="h-36 w-full object-cover" />
      <CardContent className="flex flex-col gap-3 p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="font-medium text-ink-primary">{service.name}</p>
            <Switch checked={service.status === 'active'} onCheckedChange={() => onToggleStatus(service)} aria-label={`Toggle ${service.name} active`} />
          </div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">{service.category}</p>
        </div>

        <p className="line-clamp-2 text-sm text-ink-secondary">{service.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink-primary">
            From {formatCurrency(service.startingPrice)}
            <span className="font-normal text-ink-secondary"> {PRICING_LABEL[service.pricingType]}</span>
          </span>
          <span className="text-xs text-ink-secondary">{service.bookingsCount} bookings</span>
        </div>

        <Button variant="outline" size="sm" asChild>
          <Link to="/app/services/$id/edit" params={{ id: service.id }}>
            <Pencil className="size-3.5" />
            Edit
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
