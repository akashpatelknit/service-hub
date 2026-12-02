// Shared semantic color system for StatusBadge / StatCard / EmptyState across every
// admin list page. Every class string is written out in full (not template-built) so
// Tailwind's JIT scanner can find it — see tailwind.config.js for where these resolve.
export const TONES = {
  brand: {
    chipBg: 'bg-primary-subtle dark:bg-primary-dark-subtle',
    chipText: 'text-primary dark:text-primary-dark',
    badgeBg: 'bg-status-active-bg dark:bg-status-active-dark-bg',
    badgeText: 'text-status-active-text dark:text-status-active-dark-text',
    badgeBorder: 'border-status-active-border dark:border-status-active-dark-border',
    dot: 'bg-primary dark:bg-primary-dark',
    cardGradient: 'bg-gradient-to-br from-primary-subtle to-surface dark:from-primary-dark-subtle dark:to-surface-dark',
  },
  success: {
    chipBg: 'bg-primary-subtle dark:bg-primary-dark-subtle',
    chipText: 'text-primary dark:text-primary-dark',
    badgeBg: 'bg-status-active-bg dark:bg-status-active-dark-bg',
    badgeText: 'text-status-active-text dark:text-status-active-dark-text',
    badgeBorder: 'border-status-active-border dark:border-status-active-dark-border',
    dot: 'bg-primary dark:bg-primary-dark',
    cardGradient: 'bg-gradient-to-br from-primary-subtle to-surface dark:from-primary-dark-subtle dark:to-surface-dark',
  },
  danger: {
    chipBg: 'bg-danger-subtle dark:bg-danger-dark-subtle',
    chipText: 'text-danger dark:text-danger-dark',
    badgeBg: 'bg-status-inactive-bg dark:bg-status-inactive-dark-bg',
    badgeText: 'text-status-inactive-text dark:text-status-inactive-dark-text',
    badgeBorder: 'border-status-inactive-border dark:border-status-inactive-dark-border',
    dot: 'bg-danger dark:bg-danger-dark',
    cardGradient: 'bg-gradient-to-br from-danger-subtle to-surface dark:from-danger-dark-subtle dark:to-surface-dark',
  },
  warning: {
    chipBg: 'bg-warning-subtle dark:bg-warning-dark-subtle',
    chipText: 'text-warning dark:text-warning-dark',
    badgeBg: 'bg-status-pending-bg dark:bg-status-pending-dark-bg',
    badgeText: 'text-status-pending-text dark:text-status-pending-dark-text',
    badgeBorder: 'border-status-pending-border dark:border-status-pending-dark-border',
    dot: 'bg-warning dark:bg-warning-dark',
    cardGradient: 'bg-gradient-to-br from-warning-subtle to-surface dark:from-warning-dark-subtle dark:to-surface-dark',
  },
  info: {
    chipBg: 'bg-secondary-subtle dark:bg-secondary-dark-subtle',
    chipText: 'text-secondary dark:text-secondary-dark',
    badgeBg: 'bg-secondary-subtle dark:bg-secondary-dark-subtle',
    badgeText: 'text-secondary-subtle-text dark:text-secondary-dark-subtle-text',
    badgeBorder: 'border-secondary-subtle-border dark:border-secondary-dark-subtle-border',
    dot: 'bg-secondary dark:bg-secondary-dark',
    cardGradient: 'bg-gradient-to-br from-secondary-subtle to-surface dark:from-secondary-dark-subtle dark:to-surface-dark',
  },
  purple: {
    chipBg: 'bg-accent-subtle dark:bg-accent-dark-subtle',
    chipText: 'text-accent dark:text-accent-dark',
    badgeBg: 'bg-accent-subtle dark:bg-accent-dark-subtle',
    badgeText: 'text-accent-subtle-text dark:text-accent-dark-subtle-text',
    badgeBorder: 'border-accent-subtle-border dark:border-accent-dark-subtle-border',
    dot: 'bg-accent dark:bg-accent-dark',
    cardGradient: 'bg-gradient-to-br from-accent-subtle to-surface dark:from-accent-dark-subtle dark:to-surface-dark',
  },
  neutral: {
    chipBg: 'bg-surface-sunken dark:bg-surface-dark-sunken',
    chipText: 'text-ink-secondary dark:text-ink-secondary-dark',
    badgeBg: 'bg-surface-sunken dark:bg-surface-dark-sunken',
    badgeText: 'text-ink-secondary dark:text-ink-secondary-dark',
    badgeBorder: 'border-line dark:border-line-dark',
    dot: 'bg-ink-muted dark:bg-ink-muted-dark',
    cardGradient: 'bg-surface dark:bg-surface-dark',
  },
};

export const getTone = (tone) => TONES[tone] || TONES.neutral;
