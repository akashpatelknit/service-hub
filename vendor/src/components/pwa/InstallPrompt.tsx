import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { Button } from '@/components/ui/button';

const DISMISS_KEY = 'service-hub-vendor:install-prompt-dismissed';

/**
 * Proactive "Install App" banner — most vendors won't know to manually add this to
 * their home screen via the browser menu, so this surfaces the native
 * beforeinstallprompt flow directly. Renders nothing on iOS Safari (no
 * beforeinstallprompt support there) or once already installed/dismissed for this
 * browser.
 */
export function InstallPrompt() {
  const { canInstall, isInstalled, promptInstall } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem(DISMISS_KEY) === 'true');

  if (isInstalled || !canInstall || dismissed) return null;

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, 'true');
    setDismissed(true);
  };

  return (
    <div className="flex items-center gap-3 border-b border-primary-subtle-border bg-primary-subtle px-4 py-3 text-primary-subtle-text">
      <Download className="size-5 shrink-0" />
      <p className="min-w-0 flex-1 truncate text-sm font-medium">Install ServiceHub Vendor for quicker, app-like access.</p>
      <Button
        size="sm"
        onClick={() => {
          void promptInstall();
        }}
      >
        Install
      </Button>
      <button type="button" onClick={dismiss} aria-label="Dismiss" className="shrink-0 rounded-md p-1 hover:bg-primary-subtle-border/50">
        <X className="size-4" />
      </button>
    </div>
  );
}
