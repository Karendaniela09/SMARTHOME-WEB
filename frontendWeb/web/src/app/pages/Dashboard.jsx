import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export const Dashboard = () => {
  const { t } = useTranslation();
  const [currentConsumption, setCurrentConsumption] = useState(2.4);
  const [todayTotal, setTodayTotal] = useState(15.8);
  const [monthlyTotal, setMonthlyTotal] = useState(342.5);
  const [activeDevices, setActiveDevices] = useState(8);
  const [consumptionData, setConsumptionData] = useState([]);

  useEffect(() => {
    const initialData = [];
    for (let i = 0; i < 24; i++) {
      initialData.push({
        time: `${i}:00`,
        value: Math.random() * 3 + 0.5,
      });
    }
    setConsumptionData(initialData);

    const interval = setInterval(() => {
      setCurrentConsumption((prev) => Math.max(0.5, prev + (Math.random() - 0.5) * 0.5));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const recommendations = [
    { id: 1, text: 'Apaga el aire acondicionado en zonas no utilizadas', savings: '15%' },
    { id: 2, text: 'Cambia a tarifa nocturna para electrodomésticos', savings: '12%' },
    { id: 3, text: 'Reduce temperatura del calentador de agua', savings: '8%' },
  ];

  const alerts = [
    { id: 1, type: 'warning', message: 'Consumo alto en zona "Sala de estar"', time: 'Hace 5 min' },
    { id: 2, type: 'info', message: 'Tarifa valle activa hasta las 08:00', time: 'Hace 15 min' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-bold text-gray-900 dark:text-white">{t('dashboard.title')}</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Monitoreo en tiempo real de tu consumo energético</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('dashboard.realTime')}</h3>
            <span className="text-2xl"></span>
          </div>
          <p className="font-bold text-gray-900 dark:text-white">{currentConsumption.toFixed(2)} {t('units.kw')}</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-green-600 dark:text-green-400">En vivo</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('dashboard.todayConsumption')}</h3>
            <span className="text-2xl"></span>
          </div>
          <p className="font-bold text-gray-900 dark:text-white">{todayTotal.toFixed(1)} {t('units.kwh')}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{t('units.currency')} {(todayTotal * 0.15).toFixed(2)} estimado</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('dashboard.monthlyConsumption')}</h3>
            <span className="text-2xl"></span>
          </div>
          <p className="font-bold text-gray-900 dark:text-white">{monthlyTotal.toFixed(0)} {t('units.kwh')}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2">↓ 8% vs mes anterior</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('dashboard.activeDevices')}</h3>
            <span className="text-2xl"></span>
          </div>
          <p className="font-bold text-gray-900 dark:text-white">{activeDevices}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">de 12 dispositivos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-6">Consumo de las últimas 24 horas</h2>
          <div className="h-64 flex items-end gap-1">
            {consumptionData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-indigo-500 dark:bg-indigo-400 rounded-t transition-all duration-500" style={{ height: `${(data.value / 4) * 100}%` }}></div>
                {index % 4 === 0 && <span className="text-xs text-gray-500 dark:text-gray-400">{data.time}</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-4">{t('dashboard.recommendations')}</h2>
            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div key={rec.id} className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 dark:text-green-400"></span>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">{rec.text}</p>
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">Ahorro potencial: {rec.savings}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-4">{t('dashboard.alerts')}</h2>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-3 rounded-lg border ${alert.type === 'warning' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'}`}>
                  <div className="flex items-start gap-2">
                    <span>{alert.type === 'warning' ? '' : 'ℹ'}</span>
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
