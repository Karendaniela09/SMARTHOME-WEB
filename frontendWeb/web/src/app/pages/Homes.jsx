import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const Homes = () => {
  const { t } = useTranslation();
  const [homes, setHomes] = useState([
    {
      id: '1',
      name: 'Casa Principal',
      address: 'Calle Mayor 123, Madrid',
      tariff: '2.0TD',
      zones: [
        { id: '1', name: 'Sala de estar', devices: 4, consumption: 8.5 },
        { id: '2', name: 'Cocina', devices: 3, consumption: 5.2 },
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
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-sans font-bold text-gray-800 dark:text-gray-100">{t('homes.title')}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Gestiona tus hogares, zonas y tarifas eléctricas</p>
        </div>
        <button className="bg-transparent border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-xl transition-colors">{t('homes.addHome')}</button>
      </div>

      {currentHome && (
        <>
          <div className="bg-transparent dark:bg-transparent rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="font-sans font-semibold text-gray-800 dark:text-gray-100 mb-2">{currentHome.name}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">📍 {currentHome.address}</p>
              </div>
              <button className="text-blue-500 dark:text-blue-300 hover:underline text-sm">{t('common.edit')}</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-transparent dark:bg-transparent rounded-lg border border-gray-100 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('homes.zones')}</p>
                <p className="font-bold text-gray-800 dark:text-gray-100">{currentHome.zones.length}</p>
              </div>

              <div className="p-4 bg-transparent dark:bg-transparent rounded-lg border border-gray-100 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Dispositivos totales</p>
                <p className="font-bold text-gray-800 dark:text-gray-100">{currentHome.zones.reduce((acc, zone) => acc + zone.devices, 0)}</p>
              </div>

              <div className="p-4 bg-transparent dark:bg-transparent rounded-lg border border-gray-100 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('homes.tariff')}</p>
                <p className="font-bold text-gray-800 dark:text-gray-100">{currentHome.tariff}</p>
                <button className="text-sm text-blue-500 dark:text-blue-300 hover:underline mt-1">{t('homes.configureTariff')}</button>
              </div>
            </div>
          </div>

          <div className="bg-transparent dark:bg-transparent rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
              <h2 className="font-sans font-semibold text-gray-800 dark:text-gray-100">{t('homes.zones')}</h2>
              <button onClick={() => setShowAddZone(true)} className="bg-transparent border border-gray-200 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-xl transition-colors text-sm">{t('homes.addZone')}</button>
            </div>

            {showAddZone && (
              <div className="p-6 border-b border-gray-100 dark:border-gray-700 bg-transparent dark:bg-transparent">
                <div className="flex gap-3">
                  <input type="text" placeholder={t('homes.zoneName')} value={newZoneName} onChange={(e) => setNewZoneName(e.target.value)} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white" />
                  <button onClick={addZone} className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-xl transition-colors">{t('common.save')}</button>
                  <button onClick={() => { setShowAddZone(false); setNewZoneName(''); }} className="bg-transparent border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-xl transition-colors">{t('common.cancel')}</button>
                </div>
              </div>
            )}

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentHome.zones.map((zone) => (
                  <div key={zone.id} className="bg-transparent dark:bg-transparent rounded-xl border border-gray-100 dark:border-gray-700 p-4 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-sans font-semibold text-gray-800 dark:text-gray-100 mb-1">{zone.name}</h3>
                        <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span>{zone.devices} dispositivos</span>
                          <span>{zone.consumption.toFixed(1)} {t('units.kwh')} hoy</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-sm text-gray-600 dark:text-gray-400">{t('homes.zone')}</div>
                        <div className="flex gap-2">
                          <button className="text-blue-500 dark:text-blue-300 hover:underline text-sm">{t('common.edit')}</button>
                          <button className="text-gray-500 dark:text-gray-400 hover:underline text-sm">{t('common.delete')}</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {currentHome.zones.length === 0 && (
                  <div className="p-12 text-center text-gray-500 dark:text-gray-400">No hay zonas configuradas. Agrega tu primera zona para comenzar.</div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
