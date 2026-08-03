import { Button, Tooltip } from 'antd';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'} placement="bottom">
      <Button
        type="text"
        size="large"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
        className="flex h-10 w-10 items-center justify-center rounded-btn border-0 bg-surface-sunken shadow-sm transition-colors duration-200 hover:bg-surface-hover dark:bg-surface-dark-sunken dark:hover:bg-surface-dark-hover"
        icon={
          isDark ? (
            <Sun size={18} className="text-warning-dark transition-transform duration-200" />
          ) : (
            <Moon size={18} className="text-ink-secondary transition-transform duration-200" />
          )
        }
      />
    </Tooltip>
  );
};

export default ThemeToggle;
