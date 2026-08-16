import { useTheme } from '../contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  return (
    <button
      type="button"
      className="theme-toggle"
      data-theme={theme}
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? t('controls.switchToLight') : t('controls.switchToDark')}
      title={theme === 'dark' ? t('controls.switchToLight') : t('controls.switchToDark')}
    >
      <span className="theme-toggle-thumb" aria-hidden="true" />
      <Sun className="theme-toggle-icon theme-toggle-icon-sun" aria-hidden="true" size={15} />
      <Moon className="theme-toggle-icon theme-toggle-icon-moon" aria-hidden="true" size={14} />
    </button>
  );
}

export default ThemeToggle;
