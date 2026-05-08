import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const Consumption = () => {
  const { t } = useTranslation();
  const [period, setPeriod] = useState('today');

  // reuse some stats like Dashboard to match the module layout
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

  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: Math.random() * 3 + 0.5,
  }));

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-gray-900 dark:text-white">{t('dashboard.title')}</h1>
          <p className="text-[#666666] dark:text-[#a3a3a3] mt-2">{t('dashboard.subtitle') || 'Monitoreo en tiempo real de tu consumo energético'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <p className="text-sm text-[#666666] dark:text-[#a3a3a3] mb-2">{t('dashboard.realTime')}</p>
          <p className="font-bold text-[#1a1a1a] dark:text-white">{currentConsumption.toFixed(2)} {t('units.kw')}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2">{t('dashboard.live') || 'En vivo'}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <p className="text-sm text-[#666666] dark:text-[#a3a3a3] mb-2">{t('dashboard.todayConsumption')}</p>
          <p className="font-bold text-[#1a1a1a] dark:text-white">{todayTotal} {t('units.kwh')}</p>
          <p className="text-xs text-[#666666] dark:text-[#a3a3a3] mt-1">{t('units.currency')} 2.37 estimado</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <p className="text-sm text-[#666666] dark:text-[#a3a3a3] mb-2">{t('dashboard.monthlyConsumption')}</p>
          <p className="font-bold text-[#1a1a1a] dark:text-white">{monthlyTotal} {t('units.kwh')}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2">↓ 8% vs mes anterior</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <p className="text-sm text-[#666666] dark:text-[#a3a3a3] mb-2">{t('dashboard.activeDevices')}</p>
          <p className="font-bold text-[#1a1a1a] dark:text-white">{activeDevices}</p>
          <p className="text-xs text-[#666666] dark:text-[#a3a3a3] mt-1">de 12 dispositivos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-6">{t('dashboard.last24h') || 'Consumo de las últimas 24 horas'}</h2>
          <div className="h-96 flex items-end gap-1">
            {hourlyData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-indigo-500 dark:bg-indigo-400 rounded-t transition-all duration-500" style={{ height: `${(data.value / 4) * 100}%` }}></div>
                {index % 4 === 0 && <span className="text-xs text-gray-500 dark:text-gray-400">{data.time}</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:sticky lg:top-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-4">{t('dashboard.recommendations') || 'Recomendaciones'}</h2>
            <div className="space-y-3 max-h-40 overflow-y-auto">
              {recommendations.map((rec) => (
                <div key={rec.id} className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">{rec.text}</p>
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">Ahorro potencial: {rec.savings}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-4">{t('dashboard.alerts') || 'Alertas'}</h2>
            <div className="space-y-3 max-h-40 overflow-y-auto">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-3 rounded-lg border ${alert.type === 'warning' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'}`}>
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">{alert.message}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{alert.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
