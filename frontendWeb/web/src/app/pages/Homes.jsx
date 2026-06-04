import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const Homes = () => {
  const { t } = useTranslation();
  const [homes, setHomes] = useState([
    {
      id: '1',
      name: 'Casa Principal',
      address: 'Calle 123, Colombia',
      tariff: '2.0TD',
      zones: [
        { id: '1', name: 'Sala de estar', devices: 4, consumption: 8.5 },
        { id: '2', name: 'Cocinaaa', devices: 3, consumption: 5.2 },
        { id: '3', name: 'Dormitorio', devices: 2, consumption: 2.1 },
        { id: '4', name: 'Baño', devices: 1, consumption: 4.8 },
      ],
    },
  ]);

  const [selectedHome, setSelectedHome] = useState('1');
  const [showAddZone, setShowAddZone] = useState(false);
  const [newZoneName, setNewZoneName] = useState('');

  const currentHome = homes.find((h) => h.id === selectedHome);

  const addZone = () => {
    if (!newZoneName.trim() || !currentHome) return;

    const newZone = {
      id: Date.now().toString(),
      name: newZoneName,
      devices: 0,
      consumption: 0,
    };

    setHomes((prev) => prev.map((home) => (home.id === selectedHome ? { ...home, zones: [...home.zones, newZone] } : home)));

    setNewZoneName('');
    setShowAddZone(false);
  };

  return (
    <div className="p-8 space-y-7 bg-[#f4f7fe] dark:bg-[#0f111a] min-h-screen font-sans">
      
      {/* HEADER PRINCIPAL */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1b254b] dark:text-white tracking-tight">{t('homes.title')}</h1>
          <p className="text-sm font-medium text-gray-400 mt-0.5">Gestiona tus hogares, zonas y tarifas eléctricas</p>
        </div>
        <button className="bg-[#00b074] hover:bg-[#009662] text-white font-semibold text-xs py-2.5 px-5 rounded-xl transition-all shadow-sm">
          {t('homes.addHome')}
        </button>
      </div>

      {currentHome && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* COLUMNA IZQUIERDA: LISTADO DE ZONAS (Estilo "Project summary") */}
          <div className="lg:col-span-2 bg-white dark:bg-[#151824] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-gray-50 dark:border-gray-800/50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-bold text-[#1b254b] dark:text-white">{t('homes.zones')}</h2>
                <p className="text-xs text-gray-400 mt-0.5">Distribución y control de espacios activos</p>
              </div>
              <button 
                onClick={() => setShowAddZone(!showAddZone)}
                className="bg-[#eef9f5] dark:bg-[#00b074]/10 text-[#00b074] font-bold text-xs py-2 px-4 rounded-xl transition-colors hover:bg-[#e2f5ed]"
              >
                {showAddZone ? t('common.cancel') : t('homes.addZone')}
              </button>
            </div>

            {/* FORMULARIO AGREGAR ZONA INLINE */}
            {showAddZone && (
              <div className="mb-6 p-4 bg-[#f8fafc] dark:bg-[#1c1f2e] rounded-xl border border-gray-100 dark:border-gray-800 transition-all">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    type="text" 
                    placeholder={t('homes.zoneName')} 
                    value={newZoneName} 
                    onChange={(e) => setNewZoneName(e.target.value)} 
                    className="flex-1 px-4 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-xl dark:bg-[#151824] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#00b074]" 
                  />
                  <div className="flex gap-2">
                    <button onClick={addZone} className="bg-[#00b074] hover:bg-[#009662] text-white font-bold text-xs py-2 px-4 rounded-xl transition-colors flex-1 sm:flex-none">
                      {t('common.save')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TABLA LIMPIA DE ZONAS */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="pb-3 font-semibold">{t('homes.zone')}</th>
                    <th className="pb-3 font-semibold text-center">Dispositivos</th>
                    <th className="pb-3 font-semibold text-right">Consumo Diario</th>
                    <th className="pb-3 font-semibold text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800/60 text-xs font-medium text-[#1b254b] dark:text-gray-300">
                  {currentHome.zones.map((zone) => (
                    <tr key={zone.id} className="hover:bg-gray-50/50 dark:hover:bg-[#1c1f2e]/30 transition-colors">
                      <td className="py-4 font-bold text-gray-800 dark:text-white">{zone.name}</td>
                      <td className="py-4 text-center">
                        <span className="bg-gray-100 dark:bg-[#1c1f2e] text-gray-600 dark:text-gray-400 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                          {zone.devices} u.
                        </span>
                      </td>
                      <td className="py-4 text-right font-bold text-[#00b074]">
                        {zone.consumption.toFixed(1)} {t('units.kwh')}
                      </td>
                      <td className="py-4 text-right">
                        <div className="inline-flex gap-3 justify-end">
                          <button className="text-blue-500 dark:text-blue-400 font-bold hover:underline">{t('common.edit')}</button>
                          <button className="text-gray-400 dark:text-gray-500 font-bold hover:underline">{t('common.delete')}</button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {currentHome.zones.length === 0 && (
                    <tr>
                      <td colSpan="4" className="py-10 text-center text-gray-400 font-semibold">
                        No hay zonas configuradas. Agrega tu primera zona para comenzar.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN DEL HOGAR Y ESTADÍSTICAS (Estilo "Statistic") */}
          <div className="space-y-6">
            
            {/* TARJETA RESUMEN HOGAR */}
            <div className="bg-white dark:bg-[#151824] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-gray-50 dark:border-gray-800/50">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Propiedad Activa</span>
                  <h2 className="text-base font-bold text-[#1b254b] dark:text-white tracking-tight mt-0.5">{currentHome.name}</h2>
                  <p className="text-xs text-gray-400 font-medium mt-1">{currentHome.address}</p>
                </div>
                <button className="text-blue-500 dark:text-blue-400 font-bold text-xs hover:underline">
                  {t('common.edit')}
                </button>
              </div>

              <div className="border-t border-gray-100 dark:border-gray-800 pt-4 mt-4 space-y-3.5 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">{t('homes.tariff')} asignada</span>
                  <span className="font-bold text-gray-800 dark:text-white bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-md text-[11px]">
                    {currentHome.tariff}
                  </span>
                </div>
                <button className="w-full text-center font-bold text-xs text-blue-500 dark:text-blue-400 hover:underline pt-1">
                  {t('homes.configureTariff')}
                </button>
              </div>
            </div>

            {/* TARJETA MUNDOS GLOBALES / COMPONENTES (Módulo Circular "Statistic") */}
            <div className="bg-white dark:bg-[#151824] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-gray-50 dark:border-gray-800/50">
              <h3 className="text-sm font-bold text-[#1b254b] dark:text-white mb-5">Resumen de Carga</h3>
              
              {/* Gráfico circular simulado en SVG como el de la referencia */}
              <div className="flex justify-center mb-6 relative">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-gray-100 dark:text-gray-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-[#00b074]" strokeDasharray="40, 100" strokeWidth="3.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-blue-500" strokeDasharray="25, 100" strokeDashoffset="-40" strokeWidth="3.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-amber-500" strokeDasharray="15, 100" strokeDashoffset="-65" strokeWidth="3.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-[#1b254b] dark:text-white">
                    {currentHome.zones.reduce((acc, zone) => acc + zone.devices, 0)}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium font-sans">Equipos</span>
                </div>
              </div>

              {/* Indicadores rápidos inferiores en cuadrícula */}
              <div className="grid grid-cols-2 gap-3 border-t border-gray-50 dark:border-gray-800/80 pt-4">
                <div className="text-center p-2 rounded-xl bg-gray-50/60 dark:bg-[#1c1f2e]/40">
                  <p className="text-[10px] font-medium text-gray-400 uppercase">{t('homes.zones')}</p>
                  <p className="text-base font-bold text-gray-800 dark:text-white mt-0.5">{currentHome.zones.length}</p>
                </div>
                <div className="text-center p-2 rounded-xl bg-gray-50/60 dark:bg-[#1c1f2e]/40">
                  <p className="text-[10px] font-medium text-gray-400 uppercase">Dispositivos</p>
                  <p className="text-base font-bold text-gray-800 dark:text-white mt-0.5">
                    {currentHome.zones.reduce((acc, zone) => acc + zone.devices, 0)}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}
    </div>
  );
};