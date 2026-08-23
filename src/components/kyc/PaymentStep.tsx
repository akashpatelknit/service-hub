import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { openRazorpayCheckout } from '@/lib/razorpay';
import { useInitiateKycPayment, useVerifyKycPayment } from '@/queries/useKycQueries';
import { useAuthStore } from '@/store/authStore';

/**
 * Unlike the Expo app's PaymentStep (which auto-opens checkout on mount, reasonable
 * inside a native wizard), this waits for an explicit tap — a payment popup
 * appearing the instant a web page loads reads as unexpected rather than helpful.
 */
export function PaymentStep() {
  const initiatePayment = useInitiateKycPayment();
  const verifyPayment = useVerifyKycPayment();
  const vendor = useAuthStore((state) => state.vendor);
  const [cancelled, setCancelled] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  function startPayment() {
    setCancelled(false);
    setCheckoutError(null);
    initiatePayment.mutate(undefined, {
      onSuccess: (order) => {
        openRazorpayCheckout({
          key: order.razorpayKeyId,
          order_id: order.razorpayOrder.id,
          amount: order.razorpayOrder.amount,
          currency: order.razorpayOrder.currency,
          name: 'ServiceHub',
          description: 'KYC verification fee',
          prefill: {
            name: [vendor?.firstName, vendor?.lastName].filter(Boolean).join(' ') || undefined,
            email: vendor?.email,
            contact: vendor?.phoneNumber,
          },
          theme: { color: '#16A34A' },
          handler: (response) => {
            verifyPayment.mutate({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
          },
          modal: { ondismiss: () => setCancelled(true) },
        }).catch((err: unknown) => {
          setCheckoutError(err instanceof Error ? err.message : 'Could not open the payment window.');
        });
      },
    });
  }

  if (verifyPayment.isPending) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <Loader2 className="size-6 animate-spin text-primary" />
        <p className="text-sm text-ink-secondary">Confirming payment…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-6 text-center">
      <h2 className="text-xl font-semibold text-ink-primary">Verification fee</h2>
      <p className="mb-6 mt-1 text-sm text-ink-secondary">Step 4 of 4</p>

      <p className="mb-4 max-w-xs text-sm text-ink-secondary">
        A one-time verification fee is required before your KYC goes to review.
      </p>

      {cancelled && <p className="mb-4 text-sm text-danger">Payment was cancelled — you can try again.</p>}
      {(initiatePayment.isError || checkoutError) && (
        <p className="mb-4 text-sm text-danger">{checkoutError ?? initiatePayment.error?.message}</p>
      )}
      {verifyPayment.isError && <p className="mb-4 text-sm text-danger">{verifyPayment.error.message}</p>}

      <Button size="lg" onClick={startPayment} disabled={initiatePayment.isPending}>
        {initiatePayment.isPending ? 'Preparing payment…' : 'Pay verification fee'}
      </Button>
    </div>
  );
}
