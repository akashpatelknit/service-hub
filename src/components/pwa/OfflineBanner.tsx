import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

/** Static app-shell assets are precached (see vite.config.ts's workbox config), so the shell keeps rendering offline — this just tells the vendor why data isn't updating. */
export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(() => !navigator.onLine);

  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="flex items-center justify-center gap-2 bg-warning-subtle px-4 py-2 text-xs font-medium text-warning-subtle-text">
      <WifiOff className="size-3.5 shrink-0" />
      You&apos;re offline — some information may be out of date.
    </div>
  );
}
