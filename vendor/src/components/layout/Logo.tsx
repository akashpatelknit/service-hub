import { useThemeStore } from '@/store/themeStore';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
}

/** Ported from service-hub-customer/src/components/layout/Logo.tsx — same shared brand SVGs, same dark-mode swap (the wordmark's "Hub" text is hardcoded to a dark fill, invisible on a dark surface). */
export function Logo({ className }: LogoProps) {
  const theme = useThemeStore((state) => state.theme);
  const src = theme === 'dark' ? '/servicehub-logo-dark.svg' : '/servicehub-logo.svg';

  return <img src={src} alt="ServiceHub" className={cn('h-7', className)} />;
}
