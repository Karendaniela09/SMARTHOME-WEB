import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../app/contexts/AuthContext.jsx'; 
import { useNavigate } from 'react-router-dom';

export const Sidebar = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const cerrarMenu = () => setMenuAbierto(false);
    window.addEventListener('click', cerrarMenu);
    return () => window.removeEventListener('click', cerrarMenu);
  }, []);

  const manejarNavegacion = (ruta) => {
    navigate(ruta);
    setMenuAbierto(false);
  };

  return (
    <aside className="w-72 bg-white dark:bg-[#090b12] shadow-2xl flex flex-col h-screen border-r border-gray-100 dark:border-gray-800 transition-all duration-300">
      
      {/* CABECERA CON TIPOGRAFÍA RE DISEÑADA (ESTILO LOGO PREMIUM) */}
      <div className="p-8 pb-6 flex items-center justify-between relative">
        <div className="flex flex-col">
          <h1 className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 font-sans uppercase drop-shadow-sm">
            Smart<span className="text-gray-900 dark:text-white font-light">Home</span>
          </h1>
          <div className="h-[3px] w-10 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full mt-1.5"></div>
          <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mt-2.5 uppercase tracking-widest leading-tight">
            Monitoreo Inteligente <br/> de Energía
          </p>
        </div>

        {/* BOTÓN DE MENÚ GLOBAL - AHORA CON TRES RAYAS (HAMBURGUESA) */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuAbierto(!menuAbierto);
            }}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl text-gray-500 hover:text-gray-800 dark:hover:text-white transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
          >
            {/* Se reemplazaron los punticos (⋮) por las tres rayas (≡) */}
            <span className="text-3xl font-light leading-none">≡</span>
          </button>

          {menuAbierto && (
            <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 z-50 py-2 ring-1 ring-black ring-opacity-5 animate-in fade-in zoom-in-95 duration-150">
              <button onClick={() => manejarNavegacion('/dashboard')} className="w-full text-left px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700/50 hover:text-blue-600 transition-colors">
                 Panel Principal
              </button>
              <button onClick={() => manejarNavegacion('/devices')} className="w-full text-left px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700/50 hover:text-blue-600 transition-colors">
                 Dispositivos
              </button>
              <button onClick={() => manejarNavegacion('/consumption')} className="w-full text-left px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700/50 hover:text-blue-600 transition-colors">
                 Consumo Real
              </button>
              <button onClick={() => manejarNavegacion('/reports')} className="w-full text-left px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700/50 hover:text-blue-600 transition-colors">
                 Historial y Reportes
              </button>
              <button onClick={() => manejarNavegacion('/settings')} className="w-full text-left px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700/50 hover:text-blue-600 transition-colors">
                 Configuración
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ESPACIO CENTRAL CON LA ILUSTRACIÓN SVG */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-5">
        <div className="w-full max-w-[160px] p-4 bg-blue-50/50 dark:bg-gray-800/30 rounded-3xl border border-blue-100/40 dark:border-gray-700/30 flex items-center justify-center shadow-inner">
          
          <svg className="w-24 h-24 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <path d="M13 10h-4l3-6v4h4l-3 6z" fill="currentColor" className="text-amber-500" stroke="none" />
          </svg>

        </div>
        
        <div className="text-center space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold rounded-full uppercase tracking-wider border border-emerald-100 dark:border-emerald-900/30">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Tiempo Real
          </span>
          <p className="text-[11px] text-gray-400 dark:text-gray-500 italic">Monitoreando consumo activo</p>
        </div>
      </div>

      {/* PARTE INFERIOR: PERFIL DE USUARIO Y CERRAR SESIÓN */}
      <div className="p-6 border-t border-gray-100 dark:border-gray-800/60 bg-gray-50/50 dark:bg-[#0c0f1a]">
        <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 rounded-2xl mb-4">
          <div className="w-11 h-11 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-black shadow-md shadow-blue-500/20">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-800 dark:text-white truncate">{user?.name || 'Usuario Demo'}</p>
            <p className="text-[11px] font-medium text-gray-400 truncate">{user?.email || 'conectado@smart.com'}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full bg-red-50 hover:bg-red-600 text-red-600 hover:text-white dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white font-bold py-3 px-4 rounded-xl transition-all duration-200 text-sm flex items-center justify-center gap-2"
        >
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}; 