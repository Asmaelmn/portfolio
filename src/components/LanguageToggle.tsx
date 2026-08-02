import { useTranslation } from 'react-i18next';

function LanguageToggle() {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage ?? i18n.language ?? 'en';

  const toggleLanguage = () => {
    void i18n.changeLanguage(currentLanguage.startsWith('fr') ? 'en' : 'fr');
  };

  return (
    <button
      type="button"
      className="language-toggle"
      onClick={toggleLanguage}
      aria-label={currentLanguage.startsWith('fr') ? 'Switch to English' : 'Passer en français'}
      title={currentLanguage.startsWith('fr') ? 'English' : 'Français'}
    >
      FR / EN
    </button>
  );
}

export default LanguageToggle;