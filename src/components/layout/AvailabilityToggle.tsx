import { useState } from 'react';
import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';
import { useAuthStore } from '@/store/authStore';

/**
 * Visual-only stub — PATCH /auth/vendor/me now exists (see queries/useAuthQueries.ts
 * useUpdateProfile) and technically accepts `isOnline`, but that field is meant to
 * reflect real-time presence/connectivity, not a manual preference — wiring it here
 * would let a vendor claim "online" while actually disconnected. A real fix needs a
 * presence mechanism (e.g. Socket.IO connect/disconnect), not this toggle calling the
 * profile PATCH. `isAvailable` (a genuine manual preference — "accepting new jobs
 * right now") is what VendorProfileForm now edits instead; don't conflate the two.
 * Seeds from the vendor's last-known isOnline value so it isn't misleading on load;
 * toggling only changes local UI state, nothing is sent to the API, and the first
 * toggle says so explicitly.
 */
export function AvailabilityToggle() {
  const initialOnline = useAuthStore((state) => state.vendor?.isOnline ?? false);
  const [isOnline, setIsOnline] = useState(initialOnline);
  const [hasWarned, setHasWarned] = useState(false);

  function handleChange(checked: boolean) {
    setIsOnline(checked);
    if (!hasWarned) {
      toast('Availability toggle is a preview — it isn’t connected to the backend yet.');
      setHasWarned(true);
    }
  }

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className={isOnline ? 'font-medium text-primary' : 'text-ink-secondary'}>{isOnline ? 'Online' : 'Offline'}</span>
      <Switch checked={isOnline} onCheckedChange={handleChange} aria-label="Toggle availability (preview, not yet connected to the backend)" />
    </label>
  );
}
