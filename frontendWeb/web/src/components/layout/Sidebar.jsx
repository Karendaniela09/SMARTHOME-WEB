import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../app/contexts/AuthContext.jsx';

export const Sidebar = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: '' },
    { id: 'devices', label: t('nav.devices'), icon: '' },
    { id: 'consumption', label: t('nav.consumption'), icon: '' },
    { id: 'reports', label: t('nav.reports'), icon: '' },
    { id: 'notifications', label: t('nav.notifications'), icon: '' },
    { id: 'homes', label: t('nav.homes'), icon: '' },
    { id: 'settings', label: t('nav.settings'), icon: '' },
  ];

  return (
    <aside className="w-64 bg-white/95 dark:bg-[#090b12] border-r border-[#e5e5e5] dark:border-[#111827] flex flex-col h-screen shadow-[0_20px_60px_-40px_rgba(24,102,193,0.35)]">
      <div className="p-6 border-b border-[#e5e5e5] dark:border-[#111827] bg-white/90 dark:bg-[#090b12]">
        <h1 className="text-[#1866C1] text-xl font-semibold">{t('app.name')}</h1>
        <p className="text-sm text-[#5e6f8c] dark:text-[#9ca3b7] mt-1">{t('app.tagline')}</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === `/${item.id}` || (location.pathname === '/' && item.id === 'dashboard');
          return (
            <button
              key={item.id}
              onClick={() => navigate(`/${item.id}`)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                isActive
                  ? 'bg-[#1866C1] text-white shadow-sm shadow-[#1866C1]/20'
                  : 'text-[#1a1a1a] dark:text-[#e5e5e5] hover:bg-[#f5f5f5] dark:hover:bg-[#262626]'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#e5e5e5] dark:border-[#111827] space-y-3 bg-white/90 dark:bg-[#090b12]">
        <div className="flex items-center gap-3 p-3 rounded-3xl bg-[#f5f7ff] dark:bg-[#111827] shadow-sm dark:shadow-black/20">
          <div className="w-10 h-10 rounded-2xl bg-[#1866C1] flex items-center justify-center text-white text-sm font-semibold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#1a1a1a] dark:text-white truncate">{user?.name}</p>
            <p className="text-xs text-[#6b7280] dark:text-[#9ca3af] truncate">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full rounded-full bg-transparent text-[#dc2626] hover:bg-[#fee2e2] dark:hover:bg-[#7f1d1d] py-2 px-4 transition-colors border border-[#dc2626]"
        >
          {t('auth.logout')}
        </button>
      </div>
    </aside>
  );
};
