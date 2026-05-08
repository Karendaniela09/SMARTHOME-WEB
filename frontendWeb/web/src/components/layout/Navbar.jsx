import { useTranslation } from 'react-i18next';
import { useTheme } from '../../app/contexts/ThemeContext.jsx';

export const Navbar = () => {
  const { i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const languages = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'de', label: 'DE' },
  ];

  const handleLanguageChange = (newLang) => {
    i18n.changeLanguage(newLang);
    localStorage.setItem('i18nextLng', newLang);
  };

  return (
    <nav className="bg-white dark:bg-[#1a1a1a] border-b border-[#e5e5e5] dark:border-[#333333] px-6 py-3">
      <div className="flex items-center justify-end gap-4">
        <div className="flex items-center gap-1">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-3 py-1.5 text-sm transition-colors ${
                i18n.language === lang.code
                  ? 'bg-[#1866C1] text-white'
                  : 'text-[#666666] dark:text-[#a3a3a3] hover:bg-[#f5f5f5] dark:hover:bg-[#262626]'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 text-[#666666] dark:text-[#a3a3a3] hover:bg-[#f5f5f5] dark:hover:bg-[#262626] transition-colors"
          title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
        >
          {theme === 'light' ? '' : ''}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
