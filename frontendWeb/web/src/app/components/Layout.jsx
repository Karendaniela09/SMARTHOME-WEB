import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useTheme } from '../contexts/ThemeContext.jsx';
import { useOffline } from '../contexts/OfflineContext.jsx';

export const Layout = ({ children, currentPage, onNavigate }) => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { isOnline, pendingSync } = useOffline();

  // Estado para saber qué menú flotante está abierto ('consumption', 'reports' o null)
  const [activePopover, setActivePopover] = useState(null);

  const togglePopover = (e, menuId) => {
    e.stopPropagation(); // Evita que el click se propague al botón principal
    setActivePopover(activePopover === menuId ? null : menuId);
  };

  // Cerrar los menús flotantes si el usuario hace clic en cualquier otra parte de la pantalla
  useEffect(() => {
    const closeAll = () => setActivePopover(null);
    window.addEventListener('click', closeAll);
    return () => window.removeEventListener('click', closeAll);
  }, []);

  const languages = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'de', label: 'Deutsch' },
  ];

  const getBtnStyles = (id) => `w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors relative ${
    currentPage === id
      ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
  }`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-lg flex flex-col">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h1 className="font-bold text-indigo-600 dark:text-indigo-400">{t('app.name')}</h1>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{t('app.tagline')}</p>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {/* 1. DASHBOARD */}
          <button onClick={() => onNavigate('dashboard')} className={getBtnStyles('dashboard')}>
            <div className="flex items-center gap-3">
              <span className="text-xl">📊</span>
              <span className="font-medium">{t('nav.dashboard')}</span>
            </div>
          </button>

          {/* 2. DISPOSITIVOS */}
          <button onClick={() => onNavigate('devices')} className={getBtnStyles('devices')}>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔌</span>
              <span className="font-medium">{t('nav.devices')}</span>
            </div>
          </button>

          {/* 3. CONSUMO (CON TRES PUNTOS FLOTANTES) */}
          <div className="relative">
            <button onClick={() => onNavigate('consumption')} className={getBtnStyles('consumption')}>
              <div className="flex items-center gap-3">
                <span className="text-xl">⚡</span>
                <span className="font-medium">{t('nav.consumption')}</span>
              </div>
              {/* Botón de 3 puntos */}
              <span 
                onClick={(e) => togglePopover(e, 'consumption')}
                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-gray-500 font-bold text-lg leading-none cursor-pointer"
              >
                ⋮
              </span>
            </button>

            {/* Tarjeta Flotante */}
            {activePopover === 'consumption' && (
              <div className="absolute left-full top-0 ml-2 w-48 bg-white dark:bg-gray-700 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600 z-50 p-1 py-2">
                <button onClick={() => onNavigate('consumption')} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 rounded transition-colors">
                  📊 Vista General
                </button>
                <button onClick={() => onNavigate('consumption')} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 rounded transition-colors">
                  🔌 Por Dispositivo
                </button>
              </div>
            )}
          </div>

          {/* 4. REPORTES (CON TRES PUNTOS FLOTANTES) */}
          <div className="relative">
            <button onClick={() => onNavigate('reports')} className={getBtnStyles('reports')}>
              <div className="flex items-center gap-3">
                <span className="text-xl">📈</span>
                <span className="font-medium">{t('nav.reports')}</span>
              </div>
              {/* Botón de 3 puntos */}
              <span 
                onClick={(e) => togglePopover(e, 'reports')}
                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-gray-500 font-bold text-lg leading-none cursor-pointer"
              >
                ⋮
              </span>
            </button>

            {/* Tarjeta Flotante */}
            {activePopover === 'reports' && (
              <div className="absolute left-full top-0 ml-2 w-48 bg-white dark:bg-gray-700 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600 z-50 p-1 py-2">
                <button onClick={() => onNavigate('reports')} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 rounded transition-colors">
                  📅 Reporte Mensual
                </button>
                <button onClick={() => onNavigate('reports')} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 rounded transition-colors">
                  🗓️ Historial Anual
                </button>
              </div>
            )}
          </div>

          {/* 5. NOTIFICACIONES */}
          <button onClick={() => onNavigate('notifications')} className={getBtnStyles('notifications')}>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔔</span>
              <span className="font-medium">{t('nav.notifications')}</span>
            </div>
          </button>

          {/* 6. HOGARES */}
          <button onClick={() => onNavigate('homes')} className={getBtnStyles('homes')}>
            <div className="flex items-center gap-3">
              <span className="text-xl">🏠</span>
              <span className="font-medium">{t('nav.homes')}</span>
            </div>
          </button>

          {/* 7. CONFIGURACIÓN */}
          <button onClick={() => onNavigate('settings')} className={getBtnStyles('settings')}>
            <div className="flex items-center gap-3">
              <span className="text-xl">⚙️</span>
              <span className="font-medium">{t('nav.settings')}</span>
            </div>
          </button>
        </nav>

        {/* PARTE INFERIOR */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
          {!isOnline && (
            <div className="bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-3 py-2 rounded-lg text-sm">
              🌐 Modo offline
              {pendingSync > 0 && ` (${pendingSync} pendientes)`}
            </div>
          )}

          <div className="flex items-center justify-between">
            <select
              value={i18n.language}
              onChange={(e) => i18n.changeLanguage(e.target.value)}
              className="text-sm px-2 py-1 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
              