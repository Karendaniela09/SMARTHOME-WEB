import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const Consumption = () => {
  const { t } = useTranslation();
  const [period, setPeriod] = useState('today');

  const currentConsumption = 3.02;
  const todayTotal = 15.8;
  const monthlyTotal = 343;
  const activeDevices = 8;

  const recommendations = [
    { id: 1, text: 'Apaga el aire acondicionado en zonas no utilizadas', savings: '15%' },
    { id: 2, text: 'Cambia a tarifa nocturna para electrodomésticos', savings: '12%' },
    { id: 3, text: 'Reduce temperatura del calentador de agua', savings: '8%' },
  ];

  const alerts = [
    { id: 1, type: 'warning', message: 'Consumo alto en zona "Sala de estar"', time: 'Hace 5 min' },
    { id: 2, type: 'info', message: 'Tarifa valle activa hasta las 08:00', time: 'Hace 15 min' },
  ];

  // Generación de datos simulados estables para las 24 horas
  const hourlyData = [
    { time: '0:00', value: 1.2 }, { time: '2:00', value: 0.8 }, { time: '4:00', value: 0.5 },
    { time: '6:00', value: 0.6 }, { time: '8:00', value: 2.1 }, { time: '10:00', value: 3.4 },
    { time: '12:00', value: 2.8 }, { time: '14:00', value: 3.1 }, { time: '16:00', value: 1.9 },
    { time: '18:00', value: 2.4 }, { time: '20:00', value: 3.8 }, { time: '22:00', value: 1.7 }
  ];

  return (
    // Contenedor principal con el fondo gris premium para resaltar las tarjetas blancas
    <div className="p-8 min-h-screen bg-[#f4f5f9] dark:bg-[#0f111a] font-sans antialiased text-gray-900 dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* TITULO DE CABECERA */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white">
            {t('dashboard.title', 'Panel de Control')}
          </h1>
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-1">
            {t('dashboard.subtitle', 'Monitoreo en tiempo real de tu consumo energético')}
          </p>
        </div>

        {/* CONTENEDOR DE TARJETAS DE MÉTRICAS (TOP BARS) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Tarjeta 1: Tiempo Real */}
          <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col justify-between h-36">
            <div>
              <p className="text-gray-400 dark:text-gray-500 text-xs font-semibold">{t('dashboard.realTime', 'Tiempo Real')}</p>
              <p className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white mt-1">
                {currentConsumption.toFixed(2)} <span className="text-sm font-medium text-gray-500">{t('units.kw', 'kW')}</span>
              </p>
            </div>
            <div className="mt-2">
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                {t('dashboard.live', 'En vivo')}
              </span>
            </div>
          </div>

          {/* Tarjeta 2: Consumo de Hoy */}
          <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col justify-between h-36">
            <div>
              <p className="text-gray-400 dark:text-gray-500 text-xs font-semibold">{t('dashboard.todayConsumption', 'Consumo de Hoy')}</p>
              <p className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white mt-1">
                {todayTotal} <span className="text-sm font-medium text-gray-500">{t('units.kwh', 'kWh')}</span>
              </p>
            </div>
            <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500">
              {t('units.currency', )} 2.37 estimado
            </p>
          </div>

          {/* Tarjeta 3: Consumo Mensual */}
          <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col justify-between h-36">
            <div>
              <p className="text-gray-400 dark:text-gray-500 text-xs font-semibold">{t('dashboard.monthlyConsumption', 'Consumo Mensual')}</p>
              <p className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white mt-1">
                {monthlyTotal} <span className="text-sm font-medium text-gray-500">{t('units.kwh', 'kWh')}</span>
              </p>
            </div>
            <div>
              <span className="inline-block bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 text-[11px] font-bold px-2 py-0.5 rounded-full">
                8% vs mes anterior
              </span>
            </div>
          </div>

          {/* Tarjeta 4: Dispositivos Activos */}
          <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col justify-between h-36">
            <div>
              <p className="text-gray-400 dark:text-gray-500 text-xs font-semibold">{t('dashboard.activeDevices', 'Dispositivos Activos')}</p>
              <p className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white mt-1">
                {activeDevices}
              </p>
            </div>
            <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500">
              de 12 dispositivos configurados
            </p>
          </div>

        </div>

        {/* GRID INFERIOR: GRÁFICO + COLUMNA DE DETALLES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* BLOQUE IZQUIERDO: GRÁFICO DE LAS ÚLTIMAS 24 HORAS */}
          <div className="lg:col-span-2 bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50 flex flex-col justify-between">
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[#1e1e2f] dark:text-white">
                {t('dashboard.last24h', 'Consumo de las últimas 24 horas')}
              </h3>
              <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">Fluctuación de carga por bloques horarios</p>
            </div>

            {/* AREA DEL GRÁFICO DE BARRAS ESTILIZADO */}
            <div className="h-64 flex items-end justify-between gap-3 pt-6 px-2">
              {hourlyData.map((data, index) => {
                // Calcular altura porcentual relativa (máximo simulado de 4 kW)
                const heightPercent = Math.min((data.value / 4) * 100, 100);
                
                return (
                  <div key={index} className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer">
                    <div className="w-full flex items-end h-full justify-center relative">
                      
                      {/* Tooltip táctil/hover para ver el valor exacto */}
                      <div className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-[#1e1e2f] text-white text-[10px] font-bold py-1 px-1.5 rounded-lg shadow-md transition-opacity duration-150 pointer-events-none z-10 whitespace-nowrap">
                        {data.value} kW
                      </div>

                      {/* Barra de Consumo Estilizada */}
                      <div 
                        className="w-full bg-[#2563eb] dark:bg-[#4f46e5] rounded-full transition-all duration-500 group-hover:bg-[#1d4ed8] dark:group-hover:bg-[#3b32d4]" 
                        style={{ height: `${heightPercent}%` }}
                      ></div>
                    </div>
                    {/* Muestra etiquetas cada 2 posiciones para no saturar horizontalmente */}
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-2.5">
                      {data.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* BLOQUE DERECHO: RECOMENDACIONES + ALERTAS */}
          <div className="space-y-6">
            
            {/* SECCIÓN RECOMENDACIONES */}
            <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50">
              <h3 className="text-sm font-bold text-[#1e1e2f] dark:text-white mb-4">
                {t('dashboard.recommendations', 'Recomendaciones')}
              </h3>
              <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="p-3.5 bg-emerald-50/40 dark:bg-emerald-950/10 rounded-2xl border border-emerald-100/40 dark:border-emerald-900/30">
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-normal">{rec.text}</p>
                    <p className="text-[11px] text-emerald-500 font-bold mt-1">
                      Ahorro potencial: {rec.savings}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* SECCIÓN ALERTAS */}
            <div className="bg-white dark:bg-[#151824] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-gray-100/50 dark:border-gray-800/50">
              <h3 className="text-sm font-bold text-[#1e1e2f] dark:text-white mb-4">
                {t('dashboard.alerts', 'Alertas')}
              </h3>
              <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
                {alerts.map((alert) => (
                  <div 
                    key={alert.id} 
                    className={`p-3.5 rounded-2xl border ${
                      alert.type === 'warning' 
                        ? 'bg-amber-50/40 dark:bg-amber-950/10 border-amber-100/40 dark:border-amber-900/30 text-amber-600' 
                        : 'bg-blue-50/40 dark:bg-blue-950/10 border-blue-100/40 dark:border-blue-900/30 text-[#2563eb]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-normal">{alert.message}</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium mt-1">{alert.time}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
