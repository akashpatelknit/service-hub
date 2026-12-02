import { theme as antdThemeApi } from 'antd';
import { lightTheme, darkTheme, radius, typography } from './tokens';

/**
 * Maps src/theme/tokens.js onto antd v5's ConfigProvider theme prop.
 * Uses antd's own darkAlgorithm/defaultAlgorithm as the base for component internals
 * (dropdowns, table stripes, input borders, etc.) and layers our tokens on top —
 * we don't hand-roll dark styling for antd components themselves.
 */
export const getAntdTheme = (mode) => {
  const tokens = mode === 'dark' ? darkTheme : lightTheme;
  const { colors } = tokens;

  return {
    algorithm: mode === 'dark' ? antdThemeApi.darkAlgorithm : antdThemeApi.defaultAlgorithm,
    // CSS-variable mode: a mode toggle becomes a cheap CSS custom-property update instead
    // of antd's cssinjs engine regenerating and re-injecting a full stylesheet for every
    // mounted component (Button, Table, every row/cell, Select, Card, ...). Measured this
    // costing 500ms+ of main-thread work on a ~50-row table without it — that stall, not
    // transition timing, was the dominant cause of the "components change color at
    // different times" symptom. hashed:false is safe since this app only ever runs one
    // antd theme instance at a time (no nested/competing ConfigProviders).
    cssVar: true,
    hashed: false,
    token: {
      fontFamily: typography.fontFamily,
      colorPrimary: colors.primary.DEFAULT,
      colorInfo: colors.secondary.DEFAULT,
      colorError: colors.danger.DEFAULT,
      colorWarning: colors.warning.DEFAULT,
      colorSuccess: colors.primary.DEFAULT,
      colorBgLayout: colors.background,
      colorBgContainer: colors.surface,
      colorBgElevated: colors.surface,
      colorBorder: colors.border,
      colorBorderSecondary: colors.border,
      colorText: colors.text.primary,
      colorTextSecondary: colors.text.secondary,
      colorTextTertiary: colors.text.muted,
      borderRadius: radius.md,
      fontSize: typography.body.fontSize,
    },
    components: {
      Button: { borderRadius: radius.md, controlHeight: 38, fontWeight: 500 },
      Input: { borderRadius: radius.md, controlHeight: 38 },
      Select: { borderRadius: radius.md, controlHeight: 38 },
      InputNumber: { borderRadius: radius.md, controlHeight: 38 },
      DatePicker: { borderRadius: radius.md, controlHeight: 38 },
      Card: { borderRadius: radius.lg, colorBorderSecondary: colors.border },
      Table: {
        borderRadius: radius.lg,
        headerBg: mode === 'dark' ? colors.surfaceSunken : colors.surfaceHover,
        headerColor: colors.text.secondary,
        rowHoverBg: colors.primary.subtle,
      },
      Dropdown: { borderRadiusLG: radius.md },
      Tag: { borderRadiusSM: radius.pill },
      // antd's Menu theme="dark" ships its own navy palette by default — override its
      // dark-specific tokens so the sidebar stays on our neutral dark-slate surface
      // instead of introducing a second, mismatched dark color.
      Menu: {
        darkItemBg: colors.surface,
        darkSubMenuItemBg: colors.surface,
        darkPopupBg: colors.surface,
        darkItemColor: colors.text.secondary,
        darkItemHoverBg: colors.surfaceHover,
        darkItemHoverColor: colors.text.primary,
        darkItemSelectedBg: colors.primary.subtle,
        darkItemSelectedColor: colors.primary.DEFAULT,
      },
    },
  };
};

export default getAntdTheme;
