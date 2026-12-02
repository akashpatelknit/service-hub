import { useSyncExternalStore } from 'react';
import { breakpoints } from '@/theme/tokens';

const queries = {
  isMobile: `(max-width: ${breakpoints.sm - 1}px)`,
  isTablet: `(min-width: ${breakpoints.sm}px) and (max-width: ${breakpoints.lg - 1}px)`,
  isDesktop: `(min-width: ${breakpoints.lg}px)`,
};

const subscribe = (query) => (callback) => {
  const mql = window.matchMedia(query);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
};

const useMatches = (query) =>
  useSyncExternalStore(subscribe(query), () => window.matchMedia(query).matches);

// Single source of truth for mobile/tablet/desktop across the app — boundaries come
// from src/theme/tokens.js so this hook and Tailwind's sm:/lg: classes never disagree.
export function useBreakpoint() {
  return {
    isMobile: useMatches(queries.isMobile),
    isTablet: useMatches(queries.isTablet),
    isDesktop: useMatches(queries.isDesktop),
  };
}

export default useBreakpoint;
