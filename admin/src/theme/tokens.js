/**
 * Single source of truth for the admin design system.
 *
 * - `radius`, `spacing`, and `typography` are shared (identical in both themes).
 * - `lightTheme.colors` / `darkTheme.colors` carry the same keys with different values.
 * - `shadows` differ per theme (dark relies more on borders than light does).
 *
 * Consumed by:
 *   - tailwind.config.js  (theme.extend, so `bg-surface dark:bg-surface-dark` etc. work)
 *   - antd ConfigProvider (mapped to `theme.token` / `theme.components`, Step 0 wiring)
 *
 * NOTE on `primary`: no reference screenshot was actually delivered into this
 * conversation, so the green below is NOT sampled from the image pixel data.
 * It reuses the green already established as this app's brand color elsewhere
 * in the codebase (Tailwind green-600 `#16A34A`, used in tones.js, the EmptyState
 * CTA, and the existing Button variants) so it stays consistent with what's
 * already shipped. Swap `primary` below if the real reference uses a different green.
 */

// Single boundary pair drives every responsive decision in the app — mirrored into
// tailwind.config.js `theme.extend.screens` and consumed by src/hooks/useBreakpoint.js,
// so JS-based responsive logic and Tailwind's sm:/lg: classes never drift apart.
export const breakpoints = {
  sm: 640, // < sm = mobile
  lg: 1024, // sm–lg = tablet, >= lg = desktop
};

export const radius = {
  sm: 6, // small chips, inner controls
  md: 8, // buttons, inputs, filter dropdown trigger
  lg: 12, // cards, table container
  pill: 999, // status badges
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
};

export const typography = {
  fontFamily: "'Poppins', 'Lexend', sans-serif",
  pageTitle: { fontSize: 26, fontWeight: 700, lineHeight: 1.25 },
  breadcrumb: { fontSize: 13, fontWeight: 400, lineHeight: 1.4 },
  sectionTitle: { fontSize: 16, fontWeight: 600, lineHeight: 1.4 },
  tableHeader: {
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 1.3,
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
  },
  tableBody: { fontSize: 14, fontWeight: 400, lineHeight: 1.5 },
  tableBodySecondary: { fontSize: 12, fontWeight: 400, lineHeight: 1.4 },
  body: { fontSize: 14, fontWeight: 400, lineHeight: 1.5 },
  small: { fontSize: 12, fontWeight: 400, lineHeight: 1.4 },
  badge: { fontSize: 12, fontWeight: 500, lineHeight: 1 },
};

export const lightTheme = {
  mode: 'light',
  colors: {
    primary: {
      DEFAULT: '#16A34A',
      hover: '#15803D',
      active: '#166534',
      subtle: '#F0FDF4',
      subtleText: '#166534',
      subtleBorder: '#BBF7D0',
    },
    secondary: {
      DEFAULT: '#2563EB',
      hover: '#1D4ED8',
      active: '#1E40AF',
      subtle: '#EFF6FF',
      subtleText: '#1D4ED8',
      subtleBorder: '#BFDBFE',
    },
    danger: {
      DEFAULT: '#DC2626',
      hover: '#B91C1C',
      active: '#991B1B',
      subtle: '#FEF2F2',
      subtleText: '#B91C1C',
      subtleBorder: '#FECACA',
    },
    warning: {
      DEFAULT: '#D97706',
      hover: '#B45309',
      active: '#92400E',
      subtle: '#FFFBEB',
      subtleText: '#B45309',
      subtleBorder: '#FDE68A',
    },
    accent: {
      DEFAULT: '#7C3AED',
      hover: '#6D28D9',
      active: '#5B21B6',
      subtle: '#F5F3FF',
      subtleText: '#6D28D9',
      subtleBorder: '#DDD6FE',
    },
    background: '#F5F6FA',
    surface: '#FFFFFF',
    surfaceHover: '#F9FAFB',
    surfaceSunken: '#F9FAFB', // e.g. toolbar strip inside a table card
    border: '#E5E7EB',
    borderStrong: '#D1D5DB',
    text: {
      primary: '#1F2937',
      secondary: '#6B7280',
      muted: '#9CA3AF',
      inverse: '#FFFFFF',
      link: '#2563EB',
    },
    status: {
      active: { bg: '#F0FDF4', text: '#166534', border: '#BBF7D0' },
      inactive: { bg: '#FEF2F2', text: '#B91C1C', border: '#FECACA' },
      pending: { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' },
    },
  },
  shadows: {
    xs: '0 1px 2px rgba(16, 24, 40, 0.05)',
    card: '0 1px 3px rgba(16, 24, 40, 0.08)',
    dropdown: '0 8px 24px rgba(16, 24, 40, 0.12)',
  },
};

export const darkTheme = {
  mode: 'dark',
  colors: {
    primary: {
      DEFAULT: '#22C55E',
      hover: '#16A34A',
      active: '#15803D',
      subtle: '#12281B',
      subtleText: '#4ADE80',
      subtleBorder: '#14532D',
    },
    secondary: {
      DEFAULT: '#3B82F6',
      hover: '#2563EB',
      active: '#1D4ED8',
      subtle: '#101A2E',
      subtleText: '#60A5FA',
      subtleBorder: '#1E3A8A',
    },
    danger: {
      DEFAULT: '#F87171',
      hover: '#EF4444',
      active: '#DC2626',
      subtle: '#2A1315',
      subtleText: '#FCA5A5',
      subtleBorder: '#7F1D1D',
    },
    warning: {
      DEFAULT: '#FBBF24',
      hover: '#F59E0B',
      active: '#D97706',
      subtle: '#2A2110',
      subtleText: '#FCD34D',
      subtleBorder: '#78350F',
    },
    accent: {
      DEFAULT: '#A78BFA',
      hover: '#8B5CF6',
      active: '#7C3AED',
      subtle: '#241B36',
      subtleText: '#C4B5FD',
      subtleBorder: '#4C1D95',
    },
    background: '#0F1115',
    surface: '#1A1D24',
    surfaceHover: '#232733',
    surfaceSunken: '#171A21',
    border: '#2A2E37',
    borderStrong: '#363B47',
    text: {
      primary: '#F3F4F6',
      secondary: '#B0B4BE',
      muted: '#7B8190',
      inverse: '#0F1115',
      link: '#60A5FA',
    },
    status: {
      active: { bg: '#0F2A1A', text: '#4ADE80', border: '#14532D' },
      inactive: { bg: '#2A1315', text: '#F87171', border: '#7F1D1D' },
      pending: { bg: '#2A2110', text: '#FBBF24', border: '#78350F' },
    },
  },
  shadows: {
    xs: '0 1px 2px rgba(0, 0, 0, 0.4)',
    card: '0 1px 3px rgba(0, 0, 0, 0.5)',
    dropdown: '0 8px 24px rgba(0, 0, 0, 0.6)',
  },
};

export const shadows = { light: lightTheme.shadows, dark: darkTheme.shadows };

export const themes = { light: lightTheme, dark: darkTheme };

export default themes;
