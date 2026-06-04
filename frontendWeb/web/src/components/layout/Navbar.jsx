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
    <nav className="bg-white/95 dark:bg-[#090b12] border-b border-[#e5e5e5] dark:border-[#111827] px-6 py-3 backdrop-blur-xl shadow-sm">
      <div className="flex items-center justify-end gap-4">
        <div className="flex items-center gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-3 py-1.5 text-sm rounded-full transition-all duration-200 ${
                i18n.language === lang.code
                  ? 'bg-[#1866C1] text-white shadow-sm shadow-[#1866C1]/20'
                  : 'text-[#6b7280] dark:text-[#9ca3af] hover:bg-[#f5f5f5] dark:hover:bg-[#262626]'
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
