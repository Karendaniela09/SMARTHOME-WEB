import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Reports = () => {
  const { t } = useTranslation();

  // Estados
  const [mostrarNotificaciones, setMostrarNotificaciones] = useState(false);
  const [conteoNoLeidas, setConteoNoLeidas] = useState(1);
  const [añoSeleccionado, setAñoSeleccionado] = useState('2026');
  const [menuAñoAbierto, setMenuAñoAbierto] = useState(false);
  const [modalConfiguracion, setModalConfiguracion] = useState(false);

  const nodoNotificaciones = useRef(null);
  const nodoAño = useRef(null);

  // Cerrar menús al hacer clic fuera
  useEffect(() => {
    const handleClickAfuera = (e) => {
      if (nodoNotificaciones.current && !nodoNotificaciones.current.contains(e.target)) {
        setMostrarNotificaciones(false);
      }
      if (nodoAño.current && !nodoAño.current.contains(e.target)) {
        setMenuAñoAbierto(false);
      }
    };
    document.addEventListener('mousedown', handleClickAfuera);
    return () => document.removeEventListener('mousedown', handleClickAfuera);
  }, []);

  const marcarComoLeidas = () => {
    setConteoNoLeidas(0);
  };

  return (
    <div className="p-6 min-h-screen bg-[#f4f5f9] dark:bg-[#0f111a] font-sans antialiased text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ================= ENCABEZADO PRINCIPAL ================= */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-[#151824] p-4 rounded-2xl border border-gray-100 dark:border-gray-800/40 shadow-sm">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#1e1e2f] dark:text-white m-0">
              {t('Reportes y Análisis')}
            </h1>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              {t('Sábado, 09 de mayo del 2026')} — {t('Monitoreo en tiempo real')}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            {/* BARRA DE BÚSQUEDA */}
            <div className="relative flex-1 sm:flex-none">
              <input
                type="text"
                placeholder={t('Buscar en reportes...')}
                className="w-full sm:w-60 bg-gray-50 dark:bg-gray-800/40 text-xs pl-4 pr-10 py-2.5 rounded-full border border-gray-200/60 dark:border-gray-800 focus:outline-none focus:border-indigo-500 transition-colors placeholder-gray-400 text-gray-700 dark:text-gray-200"
              />
              <button type="button" className="absolute right-1 top-1 bg-[#4c3ff7] hover:bg-indigo-700 text-white p-1.5 rounded-full shadow-sm transition-all flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* CAMPANITA DE NOTIFICACIONES */}
            <div className="relative" ref={nodoNotificaciones}>
              <button
                type="button"
                onClick={() => {
                  setMostrarNotificaciones(!mostrarNotificaciones);
                  if (!mostrarNotificaciones) marcarComoLeidas();
                }}
                className={`p-2.5 rounded-full shadow-sm hover:scale-105 transition-all relative flex items-center justify-center min-w-[40px] min-h-[40px] ${
                  mostrarNotificaciones ? 'bg-[#4c3ff7] text-white' : 'bg-white dark:bg-[#151824] text-gray-500 dark:text-gray-400'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {conteoNoLeidas > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-rose-500 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-[#151824]">
                    {conteoNoLeidas}
                  </span>
                )}
              </button>

              {/* MENÚ NOTIFICACIONES */}
              {mostrarNotificaciones && (
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-[#151824] rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 p-4 z-50">
                  <h4 className="text-xs font-bold text-gray-800 dark:text-white mb-2">{t('Notificaciones')}</h4>
                  <div className="space-y-2">
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 p-2 rounded-lg">
                      {t('El reporte mensual de Abril ya está disponible para descarga.')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================= EXPORTAR Y PROGRAMAR REPORTES ================= */}
        <div className="w-full bg-white dark:bg-[#151824] p-4 rounded-xl border border-gray-100 dark:border-gray-800/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gray-50 dark:bg-gray-800/60 p-2 rounded-xl text-[#4c3ff7]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">{t('Exportar y programar reportes')}</h3>
              <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">{t('Genera archivos descargables automáticamente en PDF/Excel o envíalos a tu correo.')}</p>
            </div>
          </div>
          <button 
            type="button" 
            onClick={() => setModalConfiguracion(true)}
            className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-white bg-[#4c3ff7] hover:bg-indigo-700 rounded-xl transition-colors shadow-sm"
          >
            {t('Configurar Reporte')}
          </button>
        </div>

        {/* ================= SECCIÓN DE TARJETAS ALINEADAS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          
          {/* TARJETA 1: CONSUMO TOTAL (DESTACADA) */}
          <div className="bg-[#4c3ff7] rounded-2xl p-5 text-white flex flex-col justify-between h-full relative overflow-hidden shadow-md">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-indigo-100 uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded">{t('Historial Acumulado')}</span>
                <h2 className="text-xs font-bold text-white/80 mt-2">{t('Consumo Total')}</h2>
              </div>
              <span className="text-[10px] font-bold bg-white/10 text-white px-2 py-0.5 rounded-full">↑ 2,08%</span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black tracking-tight">$612.917</span>
                <span className="text-xs font-medium text-indigo-200">COP</span>
              </div>
              <p className="text-[10px] text-indigo-200 mt-1">43.787 kWh registrados este mes</p>
            </div>
          </div>

          {/* TARJETA 2: CONSUMO DE AHORRO */}
          <div className="bg-white dark:bg-[#151824] rounded-2xl p-5 border border-gray-100 dark:border-gray-800/40 shadow-sm flex flex-col justify-between h-full">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-emerald-500 inline-block">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500">{t('Ahorro Estimado')}</h2>
              </div>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-0.5 rounded-full">↑ 12,4%</span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-[#1e1e2f] dark:text-white tracking-tight">$34.760</span>
                <span className="text-xs font-medium text-gray-400">COP</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">Frente al periodo anterior</p>
            </div>
          </div>

          {/* TARJETA 3: ESTADÍSTICAS / DISPOSITIVOS */}
          <div className="bg-white dark:bg-[#151824] rounded-2xl p-5 border border-gray-100 dark:border-gray-800/40 shadow-sm flex flex-col justify-between h-full">
            <div className="flex justify-between items-start">
              <h2 className="text-xs font-bold text-[#1e1e2f] dark:text-white">{t('Dispositivos Monitoreados')}</h2>
              <span className="text-xs text-gray-400 font-medium">{t('Hoy')}</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <div className="relative w-16 h-16 rounded-full border-4 border-[#4c3ff7] border-t-emerald-400 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-sm font-bold block text-gray-800 dark:text-white">24/28</span>
                  <span className="text-[9px] text-gray-400 block">{t('Activos')}</span>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-center text-gray-400">{t('9.829 lecturas de telemetría procesadas')}</p>
          </div>

        </div>

        {/* ================= SECCIÓN GRÁFICA ================= */}
        <div className="bg-white dark:bg-[#151824] p-5 rounded-2xl border border-gray-100 dark:border-gray-800/40 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-[#1e1e2f] dark:text-white">{t('Evolución del Consumo')}</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{t('Visualización del consumo energético por período')}</p>
            </div>

            {/* SELECTOR DE AÑO */}
            <div className="relative" ref={nodoAño}>
              <button
                type="button"
                onClick={() => setMenuAñoAbierto(!menuAñoAbierto)}
                className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-xl border border-gray-100 dark:border-gray-700/60 hover:bg-gray-100 transition-colors"
              >
                <span>{añoSeleccionado}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {menuAñoAbierto && (
                <div className="absolute right-0 mt-1 w-24 bg-white dark:bg-[#151824] border border-gray-100 dark:border-gray-800 rounded-xl shadow-md z-30 overflow-hidden">
                  {['2024', '2025', '2026', '2027', '2028'].map((año) => (
                    <button
                      key={año}
                      type="button"
                      onClick={() => {
                        setAñoSeleccionado(año);
                        setMenuAñoAbierto(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium"
                    >
                      {año}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CONTENEDOR DE BARRAS DE LA GRÁFICA */}
          <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2">
            {[
              { label: 'Ene', height: '30%', val: '12.400 kWh' },
              { label: 'Feb', height: '55%', val: '24.100 kWh' },
              { label: 'Mar', height: '45%', val: '18.900 kWh' },
              { label: 'Abr', height: '90%', val: '43.787 kWh', active: true },
              { label: 'May', height: '35%', val: '14.200 kWh' },
              { label: 'Jun', height: '60%', val: '28.000 kWh' },
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group relative">
                <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm whitespace-nowrap transition-opacity pointer-events-none z-10">
                  {bar.val}
                </div>
                <div 
                  style={{ height: bar.height }} 
                  className={`w-full max-w-[42px] rounded-lg transition-all duration-300 ${
                    bar.active 
                      ? 'bg-[#4c3ff7] shadow-sm' 
                      : 'bg-gray-200 dark:bg-gray-800/60 hover:bg-gray-300 dark:hover:bg-gray-700'
                  }`}
                />
                <span className="text-[11px] text-gray-400 font-medium">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= MODAL CONFIGURAR REPORTE ================= */}
        {modalConfiguracion && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-[#151824] w-full max-w-md rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">{t('Configurar Reporte')}</h3>
              <p className="text-xs text-gray-400 mb-4">{t('Selecciona las opciones para generar o programar tu archivo.')}</p>
              
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">{t('Formato')}</label>
                  <select className="w-full p-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-200 focus:outline-none">
                    <option>PDF Document (.pdf)</option>
                    <option>Excel Sheet (.xlsx)</option>
                    <option>CSV Data (.csv)</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">{t('Frecuencia de envío')}</label>
                  <select className="w-full p-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-200 focus:outline-none">
                    <option>{t('Descarga inmediata')}</option>
                    <option>{t('Semanal a mi correo')}</option>
                    <option>{t('Mensual a mi correo')}</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => setModalConfiguracion(false)} 
                  className="flex-1 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors"
                >
                  {t('Cancelar')}
                </button>
                <button 
                  onClick={() => setModalConfiguracion(false)} 
                  className="flex-1 py-2 bg-[#4c3ff7] text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors"
                >
                  {t('Generar')}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export { Reports };
export default Reports;
