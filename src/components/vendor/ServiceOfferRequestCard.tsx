import { format, parseISO } from 'date-fns';
import { Loader2, RotateCcw, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ServiceOfferRequestStatusBadge } from './ServiceOfferRequestStatusBadge';
import type { ServiceOfferRequest } from '@/api/types';

interface ServiceOfferRequestCardProps {
  request: ServiceOfferRequest;
  onWithdraw: (request: ServiceOfferRequest) => void;
  onRequestAgain: (request: ServiceOfferRequest) => void;
  isWithdrawing?: boolean;
  isRequestingAgain?: boolean;
}

export function ServiceOfferRequestCard({ request, onWithdraw, onRequestAgain, isWithdrawing, isRequestingAgain }: ServiceOfferRequestCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium text-ink-primary">{request.target.name}</p>
            <p className="text-xs capitalize text-ink-secondary">{request.targetType}</p>
          </div>
          <ServiceOfferRequestStatusBadge status={request.status} />
        </div>

        <p className="text-xs text-ink-muted">Requested {format(parseISO(request.requestedAt), 'MMM d, yyyy')}</p>

        {request.status === 'rejected' && request.rejectionReason && (
          <p className="rounded-md bg-danger-subtle px-3 py-2 text-sm text-danger-subtle-text">{request.rejectionReason}</p>
        )}

        {request.status === 'pending' && (
          <Button variant="outline" size="sm" onClick={() => onWithdraw(request)} disabled={isWithdrawing}>
            {isWithdrawing ? <Loader2 className="size-3.5 animate-spin" /> : <X className="size-3.5" />}
            Withdraw
          </Button>
        )}

        {request.status === 'rejected' && (
          <Button variant="outline" size="sm" onClick={() => onRequestAgain(request)} disabled={isRequestingAgain}>
            {isRequestingAgain ? <Loader2 className="size-3.5 animate-spin" /> : <RotateCcw className="size-3.5" />}
            Request again
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
