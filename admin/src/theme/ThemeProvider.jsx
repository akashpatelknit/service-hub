import { createContext, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { ConfigProvider } from 'antd';
import { getAntdTheme } from './antdTheme';

const STORAGE_KEY = 'service-hub-admin:theme';
const NO_TRANSITION_CLASS = 'theme-switching';
const ThemeContext = createContext(undefined);

const getInitialMode = () => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Suppresses every CSS transition for one paint so a mode switch lands as a single
// atomic flip instead of a cross-fade — see index.css for the `.theme-switching` rule.
// Without this, antd's own internal component transitions (each with their own
// duration/easing, outside our control) and our Tailwind `dark:` transitions finish at
// different times, which reads as "components changing color at different times" even
// when the underlying state change was perfectly synchronous.
const withNoTransition = (root, apply) => {
  root.classList.add(NO_TRANSITION_CLASS);
  apply();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove(NO_TRANSITION_CLASS);
    });
  });
};

// Keeps antd's ConfigProvider and Tailwind's `dark:` classes flipping in lockstep:
// both read off this one `mode` value, so they can never drift out of sync.
export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(getInitialMode);
  const isFirstRun = useRef(true);

  // useLayoutEffect (not useEffect) so the `dark` class lands in the SAME commit as
  // antd's re-themed render, before the browser paints — useEffect runs after paint,
  // which was letting antd-styled elements paint one frame ahead of Tailwind ones.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle('dark', mode === 'dark');
      root.style.colorScheme = mode;
      window.localStorage.setItem(STORAGE_KEY, mode);
    };

    if (isFirstRun.current) {
      // Nothing to guard on mount — index.html's inline script already applied the
      // class before React hydrated, so there's no transition to suppress here.
      isFirstRun.current = false;
      apply();
    } else {
      withNoTransition(root, apply);
    }
  }, [mode]);

  // Only follow the OS preference live if the user hasn't made an explicit choice yet.
  useLayoutEffect(() => {
    if (window.localStorage.getItem(STORAGE_KEY)) return undefined;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setMode(e.matches ? 'dark' : 'light');
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const value = useMemo(
    () => ({
      mode,
      isDark: mode === 'dark',
      toggleTheme: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
      setTheme: setMode,
    }),
    [mode]
  );

  const antdTheme = useMemo(() => getAntdTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={value}>
      <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>
    </ThemeContext.Provider>
  );
};

ThemeProvider.propTypes = {
  children: PropTypes.node,
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
};
