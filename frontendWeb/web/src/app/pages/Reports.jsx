import React from 'react';
import { useTranslation } from 'react-i18next';

export const Reports = () => {
  const { t } = useTranslation();

  return (
    // Fondo gris azulado premium que hace resaltar las tarjetas blancas, igual que en las referencias
    <div className="p-8 min-h-screen bg-[#f4f5f9] dark:bg-[#0f111a] font-sans antialiased text-gray-900 dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        
        {/* CABECERA ESTILO DEALDECK */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white">
              {t('reports.title', 'Sales Report')}
            </h1>
            <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-1">
              Sabado, 09 de mayo del 2026
            </p>
          </div>
          
          {/* Iconos de utilidad superiores rápidos (Buscador, Notificación, Perfil) */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button className="p-2 bg-white dark:bg-[#151824] rounded-full shadow-sm text-gray-500 dark:text-gray-400 hover:scale-105 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            <button className="p-2 bg-white dark:bg-[#151824] rounded-full shadow-sm text-gray-500 dark:text-gray-400 hover:scale-105 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            </button>
          </div>
        </div>

        {/* CONTENEDOR PRINCIPAL: REPLICANDO EL GRID DE LA IMAGEN */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* SECCIÓN IZQUIERDA Y CENTRAL: MÉTRICAS Y GRÁFICO PRINCIPAL */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* MINICARDS DE METRICAS SUPERIORES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Tarjeta Destacada Azul de Marca (Total Sales) */}
              <div className="bg-[#4f46e5] rounded-3xl p-6 text-white shadow-lg shadow-indigo-500/10 flex flex-col justify-between h-40 relative overflow-hidden group">
                <div className="flex justify-between items-start z-10">
                  <div className="p-2.5 bg-white/10 rounded-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  </div>
                  <span className="bg-[#22c55e]/20 text-[#22c55e] text-[11px] font-bold px-2 py-0.5 rounded-full border border-[#22c55e]/30">
                    +2.08%
                  </span>
                </div>
                <div className="mt-4 z-10">
                  <p className="text-white/70 text-xs font-medium">Consumo total</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold tracking-tight">$612.917</span>
                    <span className="text-[10px] text-white/50 font-medium"></span>
                  </div>
                </div>
                {/* Efecto de fondo sutil abstracto estilo dashboard */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:scale-120 transition-transform"></div>
              </div>

              {/* Tarjeta de métrica Blanca (Total Orders) */}
              <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col justify-between h-40">
                <div className="flex justify-between items-start">
                  <div className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl text-gray-500 dark:text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  </div>
                  <span className="bg-[#22c55e]/10 text-[#22c55e] text-[11px] font-bold px-2 py-0.5 rounded-full">
                    +12.4%
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-gray-400 dark:text-gray-500 text-xs font-medium">Consumo de ahorro</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white">34.760</span>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium"></span>
                  </div>
                </div>
              </div>

            </div>

            {/* TARJETA DEL GRÁFICO PRINCIPAL (Customer Habits) */}
            <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-bold text-[#1e1e2f] dark:text-white">Consumo</h3>
                  <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">Seguimiento del consumo de sus clientes</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-400 border border-gray-100 dark:border-gray-800 rounded-xl px-3 py-1.5 bg-gray-50/50 dark:bg-gray-900 flex items-center gap-1.5 cursor-pointer">
                    2025
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </div>
              </div>

              {/* GRÁFICO CONCEPTUAL EN BARRAS REPLICANDO LA REFERENCIA */}
              <div className="h-48 flex items-end justify-between gap-2 pt-4 px-2 relative">
                {/* Barras verticales ficticias con las paletas azuladas */}
                {[
                  { m: 'Ene', h1: 'h-[40%]', h2: 'h-[25%]' },
                  { m: 'Feb', h1: 'h-[75%]', h2: 'h-[45%]' },
                  { m: 'Mar', h1: 'h-[55%]', h2: 'h-[30%]' },
                  { m: 'Abr', h1: 'h-[90%]', h2: 'h-[60%]', active: true }, // Barra destacada con el Tooltip de la imagen
                  { m: 'May', h1: 'h-[45%]', h2: 'h-[20%]' },
                  { m: 'Jun', h1: 'h-[65%]', h2: 'h-[40%]' },
                  { m: 'Jul', h1: 'h-[80%]', h2: 'h-[50%]' },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end relative group">
                    
                    {/* Tooltip flotante simulado en la barra activa */}
                    {bar.active && (
                      <div className="absolute -top-6 bg-[#1e1e2f] text-white text-[9px] font-bold py-1 px-2 rounded-lg shadow-md z-20 flex flex-col items-center">
                        43.787 Consumo 
                        <div className="w-1.5 h-1.5 bg-[#1e1e2f] rotate-45 -translate-y-0.5 mt-0.5"></div>
                      </div>
                    )}

                    <div className="w-full flex gap-1 items-end h-full justify-center">
                      <div className={`w-2 sm:w-3.5 ${bar.h1} rounded-full transition-all duration-300 ${bar.active ? 'bg-[#4f46e5]' : 'bg-gray-200 dark:bg-gray-800 group-hover:bg-[#4f46e5]/40'}`}></div>
                      <div className={`w-2 sm:w-3.5 ${bar.h2} rounded-full transition-all duration-300 ${bar.active ? 'bg-[#818cf8]' : 'bg-indigo-100 dark:bg-indigo-950/40'}`}></div>
                    </div>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium mt-1">{bar.m}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* LADO DERECHO: REPORTES SECUNDARIOS / ESTADÍSTICAS CIRCULARES */}
          <div className="space-y-6">
            
            {/* TARJETA CIRCULAR ESTILO REGISTROS DE PRODUCTO */}
            <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-[#1e1e2f] dark:text-white">Estadisticas del producto</h3>
                  <span className="text-[11px] font-bold text-gray-400 flex items-center gap-1 cursor-pointer">
                    Hoy <svg xmlns="http://www.w3.org/2000/svg" className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </div>
                
                {/* Gráfico circular en CSS (Donut conceptual simplificado muy limpio) */}
                <div className="my-6 flex justify-center relative">
                  <div className="w-32 h-32 rounded-full border-8 border-gray-100 dark:border-gray-800 flex items-center justify-center relative">
                    {/* Anillo de color absoluto encima */}
                    <div className="absolute inset-0 rounded-full border-8 border-t-[#4f46e5] border-r-[#818cf8] border-b-transparent border-l-transparent animate-pulse"></div>
                    <div className="text-center">
                      <span className="text-xl font-bold tracking-tight text-[#1e1e2f] dark:text-white">9.829</span>
                      <p className="text-[9px] text-gray-400 font-medium mt-0.5">Consumo</p>
                    </div>
                  </div>
                </div>

                {/* Leyendas inferiores limpias de categorías */}
                <div className="space-y-2.5 mt-4">
                  {[
                    { name: 'Habitacion 1', val: '2.487', p: '+1,8%', bg: 'bg-[#4f46e5]' },
                    { name: 'Ventilador', val: '1.828', p: '+2,3%', bg: 'bg-[#818cf8]' },
                    { name: 'Sala', val: '1.463', p: '-1,04%', bg: 'bg-rose-400', neg: true },
                  ].map((cat, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs font-medium">
                      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                        <span className={`w-2 h-2 rounded-full ${cat.bg}`}></span>
                        {cat.name}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#1e1e2f] dark:text-white font-bold">{cat.val}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${cat.neg ? 'bg-rose-50 text-rose-500 dark:bg-rose-950/20' : 'bg-emerald-50 text-emerald-500 dark:bg-emerald-950/20'}`}>
                          {cat.p}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* ACCIÓN EXTRA ABAJO (Exportar y Programar Reportes) */}
        <div className="mt-6 bg-white dark:bg-[#151824] rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 text-[#4f46e5] dark:text-indigo-400 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1e1e2f] dark:text-white">Exportar y programar reportes</h4>
              <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500">Genera archivos descargables automáticamente o envíalos a tu email.</p>
            </div>
          </div>
          <button className="w-full sm:w-auto bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold py-2.5 px-5 rounded-xl transition-all shadow-sm shadow-indigo-100 dark:shadow-none">
            Configurar Reporte
          </button>
        </div>

      </div>
    </div>
  );
};
