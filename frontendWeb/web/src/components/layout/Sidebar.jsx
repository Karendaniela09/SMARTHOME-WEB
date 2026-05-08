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
    <aside className="w-64 bg-white dark:bg-[#1a1a1a] border-r border-[#e5e5e5] dark:border-[#333333] flex flex-col h-screen">
      <div className="p-6 border-b border-[#e5e5e5] dark:border-[#333333]">
        <h1 className="text-[#1866C1]">{t('app.name')}</h1>
        <p className="text-sm text-[#666666] dark:text-[#a3a3a3] mt-1">{t('app.tagline')}</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === `/${item.id}` || (location.pathname === '/' && item.id === 'dashboard');
          return (
            <button
              key={item.id}
              onClick={() => navigate(`/${item.id}`)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-colors ${
                isActive
                  ? 'bg-[#1866C1] text-white'
                  : 'text-[#1a1a1a] dark:text-[#e5e5e5] hover:bg-[#f5f5f5] dark:hover:bg-[#262626]'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#e5e5e5] dark:border-[#333333] space-y-3">
        <div className="flex items-center gap-3 p-3 bg-[#f5f5f5] dark:bg-[#262626]">
          <div className="w-10 h-10 bg-[#1866C1] flex items-center justify-center text-white">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#1a1a1a] dark:text-white truncate">{user?.name}</p>
            <p className="text-xs text-[#666666] dark:text-[#a3a3a3] truncate">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full bg-transparent text-[#dc2626] hover:bg-[#fee2e2] dark:hover:bg-[#7f1d1d] py-2 px-4 transition-colors border border-[#dc2626]"
        >
          {t('auth.logout')}
        </button>
      </div>
    </aside>
  );
};
