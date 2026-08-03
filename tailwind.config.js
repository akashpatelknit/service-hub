import { lightTheme, darkTheme, radius, shadows, breakpoints } from "./src/theme/tokens.js";

/**
 * Design-system color tokens are added under new names (primary, secondary, danger,
 * warning, page, surface, line, ink, status*) so they never collide with the legacy
 * `cardbg` / `muted` / `border` tokens still used by pages outside the Step 4 scope.
 * Every family carries both a light value and a `-dark` suffixed value, e.g.
 * `bg-primary dark:bg-primary-dark`, per the class-based dark mode strategy.
 */
const colorFamily = (light, dark) => ({
  DEFAULT: light.DEFAULT,
  hover: light.hover,
  active: light.active,
  subtle: light.subtle,
  "subtle-text": light.subtleText,
  "subtle-border": light.subtleBorder,
  dark: dark.DEFAULT,
  "dark-hover": dark.hover,
  "dark-active": dark.active,
  "dark-subtle": dark.subtle,
  "dark-subtle-text": dark.subtleText,
  "dark-subtle-border": dark.subtleBorder,
});

const statusFamily = (light, dark) => ({
  bg: light.bg,
  text: light.text,
  border: light.border,
  "dark-bg": dark.bg,
  "dark-text": dark.text,
  "dark-border": dark.border,
});

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Same numeric values as Tailwind's stock sm/lg — kept here only so tokens.js
      // stays the single source of truth (see src/hooks/useBreakpoint.js).
      screens: {
        sm: `${breakpoints.sm}px`,
        lg: `${breakpoints.lg}px`,
      },
      colors: {
        // legacy tokens — untouched, still relied on by pages outside Step 4 scope
        cardbg: "#F9F9F9",
        muted: "rgba(28,28,28,.4)",
        border: "#EFEFF4",

        // design-system tokens (src/theme/tokens.js is the single source of truth)
        primary: colorFamily(lightTheme.colors.primary, darkTheme.colors.primary),
        secondary: colorFamily(lightTheme.colors.secondary, darkTheme.colors.secondary),
        danger: colorFamily(lightTheme.colors.danger, darkTheme.colors.danger),
        warning: colorFamily(lightTheme.colors.warning, darkTheme.colors.warning),
        accent: colorFamily(lightTheme.colors.accent, darkTheme.colors.accent),
        page: { DEFAULT: lightTheme.colors.background, dark: darkTheme.colors.background },
        surface: {
          DEFAULT: lightTheme.colors.surface,
          hover: lightTheme.colors.surfaceHover,
          sunken: lightTheme.colors.surfaceSunken,
          dark: darkTheme.colors.surface,
          "dark-hover": darkTheme.colors.surfaceHover,
          "dark-sunken": darkTheme.colors.surfaceSunken,
        },
        line: {
          DEFAULT: lightTheme.colors.border,
          strong: lightTheme.colors.borderStrong,
          dark: darkTheme.colors.border,
          "dark-strong": darkTheme.colors.borderStrong,
        },
        ink: {
          primary: lightTheme.colors.text.primary,
          secondary: lightTheme.colors.text.secondary,
          muted: lightTheme.colors.text.muted,
          inverse: lightTheme.colors.text.inverse,
          link: lightTheme.colors.text.link,
          "primary-dark": darkTheme.colors.text.primary,
          "secondary-dark": darkTheme.colors.text.secondary,
          "muted-dark": darkTheme.colors.text.muted,
          "inverse-dark": darkTheme.colors.text.inverse,
          "link-dark": darkTheme.colors.text.link,
        },
        "status-active": statusFamily(lightTheme.colors.status.active, darkTheme.colors.status.active),
        "status-inactive": statusFamily(lightTheme.colors.status.inactive, darkTheme.colors.status.inactive),
        "status-pending": statusFamily(lightTheme.colors.status.pending, darkTheme.colors.status.pending),
      },
      borderRadius: {
        btn: `${radius.md}px`,
        card: `${radius.lg}px`,
        pill: `${radius.pill}px`,
      },
      boxShadow: {
        "card-light": shadows.light.card,
        "dropdown-light": shadows.light.dropdown,
        "card-dark": shadows.dark.card,
        "dropdown-dark": shadows.dark.dropdown,
      },
      transitionProperty: {
        theme: "background-color, border-color, color, box-shadow",
      },
      fontFamily: {
        lexend: ["Lexend", "sans-serif"], // Add Lexend font
      },
    },
  },
  scrollbar: ["rounded"],
  plugins: [],
};
