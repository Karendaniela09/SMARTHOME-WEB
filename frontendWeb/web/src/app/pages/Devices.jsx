import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const Devices = () => {
  const { t } = useTranslation();
  const [devices, setDevices] = useState([
    { id: '1', name: 'Aire Acondicionado', type: 'climate', zone: 'Sala de estar', status: 'active', power: 1200, consumption: 3.6, scheduleEnabled: true, startTime: '22:00', endTime: '06:00', threshold: 2500 },
    { id: '2', name: 'Refrigerador', type: 'appliance', zone: 'Cocina', status: 'active', power: 150, consumption: 1.2, scheduleEnabled: false, startTime: '00:00', endTime: '00:00', threshold: 500 },
    { id: '3', name: 'Calentador de agua', type: 'heating', zone: 'Baño', status: 'active', power: 2000, consumption: 4.8, scheduleEnabled: true, startTime: '05:00', endTime: '07:00', threshold: 3000 },
    { id: '4', name: 'Televisor', type: 'entertainment', zone: 'Sala de estar', status: 'inactive', power: 100, consumption: 0, scheduleEnabled: false, startTime: '18:00', endTime: '23:00', threshold: 300 },
    { id: '5', name: 'Lavadora', type: 'appliance', zone: 'Lavandería', status: 'inactive', power: 500, consumption: 0, scheduleEnabled: false, startTime: '10:00', endTime: '12:00', threshold: 1500 },
    { id: '6', name: 'Luces LED', type: 'lighting', zone: 'Dormitorio', status: 'active', power: 40, consumption: 0.3, scheduleEnabled: true, startTime: '19:00', endTime: '00:00', threshold: 100 },
  ]);

  const [deviceAConfigurar, setDeviceAConfigurar] = useState(null);
  const [mostrarModalAgregar, setMostrarModalAgregar] = useState(false);

  // Estados comunes para los formularios
  const [formNombre, setFormNombre] = useState('');
  const [formZona, setFormZona] = useState('');
  const [formTipo, setFormTipo] = useState('lighting');
  const [formPower, setFormPower] = useState(100);
  const [formScheduleEnabled, setFormScheduleEnabled] = useState(false);
  const [formStartTime, setFormStartTime] = useState('08:00');
  const [formEndTime, setFormEndTime] = useState('18:00');
  const [formThreshold, setFormThreshold] = useState(1500);

  const toggleDevice = (deviceId) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId
          ? {
              ...device,
              status: device.status === 'active' ? 'inactive' : 'active',
              consumption: device.status === 'active' ? 0 : (device.power / 1000) * 3,
            }
          : device
      )
    );
  };

  // Abrir modal de Agregar Dispositivo reseteando los campos
  const abrirModalAgregar = () => {
    setFormNombre('');
    setFormZona('Sala de estar');
    setFormTipo('lighting');
    setFormPower(100);
    setFormScheduleEnabled(false);
    setFormStartTime('08:00');
    setFormEndTime('18:00');
    setFormThreshold(1500);
    setMostrarModalAgregar(true);
  };

  // Crear el nuevo dispositivo
  const agregarDispositivo = (e) => {
    e.preventDefault();
    const nuevoDispositivo = {
      id: Date.now().toString(),
      name: formNombre,
      type: formTipo,
      zone: formZona,
      status: 'inactive',
      power: Number(formPower),
      consumption: 0,
      scheduleEnabled: formScheduleEnabled,
      startTime: formStartTime,
      endTime: formEndTime,
      threshold: Number(formThreshold),
    };

    setDevices((prev) => [...prev, nuevoDispositivo]);
    setMostrarModalAgregar(false);
  };

  const abrirConfiguracion = (device) => {
    setDeviceAConfigurar(device);
    setFormNombre(device.name);
    setFormZona(device.zone);
    setFormScheduleEnabled(device.scheduleEnabled || false);
    setFormStartTime(device.startTime || '08:00');
    setFormEndTime(device.endTime || '18:00');
    setFormThreshold(device.threshold || 1000);
  };

  const guardarConfiguracion = (e) => {
    e.preventDefault();
    setDevices((prev) =>
      prev.map((d) =>
        d.id === deviceAConfigurar.id
          ? {
              ...d,
              name: formNombre,
              zone: formZona,
              scheduleEnabled: formScheduleEnabled,
              startTime: formStartTime,
              endTime: formEndTime,
              threshold: Number(formThreshold),
            }
          : d
      )
    );
    setDeviceAConfigurar(null);
  };

  const getDeviceIcon = (type) => {
    const icons = {
      climate: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
        </svg>
      ),
      appliance: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      heating: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A8 8 0 0117.657 18.657z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14a3 3 0 110-6 3 3 0 010 6z" />
        </svg>
      ),
      entertainment: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
        </svg>
      ),
      lighting: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    };
    return icons[type] || icons.lighting;
  };

  return (
    <div className="p-8 min-h-screen bg-[#f4f5f9] dark:bg-[#0f111a] font-sans antialiased text-gray-900 dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* CABECERA ORIGINAL CON EL BOTÓN VINCULADO */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white">
              {t('devices.title', 'Mis Dispositivos')}
            </h1>
            <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-1">
              Gestiona y controla todos tus dispositivos IoT
            </p>
          </div>
          <button 
            onClick={abrirModalAgregar}
            className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold py-2.5 px-5 rounded-2xl transition-all shadow-md shadow-blue-500/10 self-end sm:self-auto"
          >
            {t('devices.addDevice', 'Agregar Dispositivo')}
          </button>
        </div>

        {/* REJILLA DE DISPOSITIVOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device) => {
            const isActive = device.status === 'active';
            return (
              <div 
                key={device.id} 
                className={`rounded-3xl p-6 transition-all duration-300 border shadow-[0_8px_30px_rgb(0,0,0,0.01)] ${
                  isActive 
                    ? 'bg-[#2563eb] border-transparent text-white shadow-lg shadow-blue-500/15' 
                    : 'bg-white dark:bg-[#151824] border-gray-100/50 dark:border-gray-800/50 text-gray-900 dark:text-white opacity-85'
                }`}
              >
                {/* BLOQUE SUPERIOR */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3.5">
                    <div className={`p-3 rounded-2xl transition-colors duration-200 ${isActive ? 'bg-white/15 text-white' : 'bg-[#2563eb]/10 text-[#2563eb] dark:bg-[#2563eb]/20 dark:text-blue-400'}`}>
                      {getDeviceIcon(device.type)}
                    </div>
                    <div>
                      <h3 className={`text-sm font-bold tracking-tight ${isActive ? 'text-white' : 'text-[#1e1e2f] dark:text-white'}`}>{device.name}</h3>
                      <p className={`text-[11px] font-semibold mt-0.5 ${isActive ? 'text-white/70' : 'text-gray-400 dark:text-gray-500'}`}>{device.zone}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors ${isActive ? 'bg-white/20 text-white' : 'bg-gray-50 text-gray-400 dark:bg-gray-900 dark:text-gray-500'}`}>
                    {isActive ? t('devices.active', 'Activo') : t('devices.inactive', 'Inactivo')}
                  </span>
                </div>

                {/* MÉTRICAS CENTRALES */}
                <div className={`grid grid-cols-2 gap-4 mb-6 py-4 border-t border-b ${isActive ? 'border-white/10' : 'border-gray-100/70 dark:border-gray-800/60'}`}>
                  <div>
                    <span className={`block text-[11px] font-medium ${isActive ? 'text-white/70' : 'text-gray-400 dark:text-gray-500'}`}>{t('devices.power', 'Potencia')}</span>
                    <span className={`text-sm font-bold mt-0.5 inline-block ${isActive ? 'text-white' : 'text-gray-800 dark:text-gray-200'}`}>
                      {device.power} <span className={`text-[10px] font-medium ${isActive ? 'text-white/60' : 'text-gray-400'}`}>{t('units.w', 'W')}</span>
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[11px] font-medium ${isActive ? 'text-white/70' : 'text-gray-400 dark:text-gray-500'}`}>Consumo hoy</span>
                    <span className={`text-sm font-bold mt-0.5 inline-block ${isActive ? 'text-white' : 'text-gray-800 dark:text-gray-200'}`}>
                      {device.consumption.toFixed(1)} <span className={`text-[10px] font-medium ${isActive ? 'text-white/60' : 'text-gray-400'}`}>{t('units.kwh', 'kWh')}</span>
                    </span>
                  </div>
                </div>

                {/* ACCIONES */}
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleDevice(device.id)} className={`flex-1 text-xs font-bold py-2.5 px-4 rounded-xl transition-all duration-200 active:scale-95 ${isActive ? 'bg-white text-[#2563eb] hover:bg-white/90 shadow-sm' : 'bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-md shadow-blue-500/10'}`}>
                    {isActive ? t('devices.turnOff', 'Apagar') : t('devices.turnOn', 'Encender')}
                  </button>
                  <button onClick={() => abrirConfiguracion(device)} className={`text-xs font-bold py-2.5 px-4 rounded-xl transition-colors border ${isActive ? 'border-white/20 text-white hover:bg-white/10' : 'border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                    {t('devices.configure', 'Configurar')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MODAL 1: NUEVO DISPOSITIVO (Igual de compacto al de ajustes) */}
      {mostrarModalAgregar && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#151824] border border-gray-100 dark:border-gray-800 w-full max-w-sm rounded-2xl p-5 shadow-xl text-gray-900 dark:text-white space-y-4">
            
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3">
              <div>
                <h2 className="text-sm font-bold">Nuevo Dispositivo</h2>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">Vincular un equipo al ecosistema</p>
              </div>
              <button onClick={() => setMostrarModalAgregar(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 font-bold text-xs">✕</button>
            </div>

            <form onSubmit={agregarDispositivo} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Nombre</label>
                  <input type="text" value={formNombre} onChange={(e) => setFormNombre(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none" placeholder="Ej: Microondas" required />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Categoría</label>
                  <select value={formTipo} onChange={(e) => setFormTipo(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none">
                    <option value="lighting">Iluminación</option>
                    <option value="climate">Climatización</option>
                    <option value="appliance">Electrodoméstico</option>
                    <option value="heating">Calefacción</option>
                    <option value="entertainment">Entretenimiento</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Ubicación</label>
                  <select value={formZona} onChange={(e) => setFormZona(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none">
                    <option value="Sala de estar">Sala de estar</option>
                    <option value="Cocina">Cocina</option>
                    <option value="Baño">Baño</option>
                    <option value="Lavandería">Lavandería</option>
                    <option value="Dormitorio">Dormitorio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Potencia Base</label>
                  <div className="relative">
                    <input type="number" value={formPower} onChange={(e) => setFormPower(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none" required />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400">W</span>
                  </div>
                </div>
              </div>

              {/* Horario */}
              <div className="p-3 bg-blue-50/40 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-900/10 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">Programar Encendido</span>
                  <input type="checkbox" checked={formScheduleEnabled} onChange={(e) => setFormScheduleEnabled(e.target.checked)} className="w-4 h-4 accent-blue-600 cursor-pointer" />
                </div>
                <div className={`grid grid-cols-2 gap-2 transition-opacity ${formScheduleEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                  <div>
                    <label className="block text-[9px] font-semibold text-gray-400 mb-0.5">Desde</label>
                    <input type="time" value={formStartTime} onChange={(e) => setFormStartTime(e.target.value)} className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2 py-1 text-xs font-bold" />
                  </div>
                  <div>
                    <label className="block text-[9px] font-semibold text-gray-400 mb-0.5">Hasta</label>
                    <input type="time" value={formEndTime} onChange={(e) => setFormEndTime(e.target.value)} className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2 py-1 text-xs font-bold" />
                  </div>
                </div>
              </div>

              {/* Umbral */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Umbral de Consumo Seguro</label>
                <div className="relative">
                  <input type="number" value={formThreshold} onChange={(e) => setFormThreshold(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none" required />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400">W</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                <button type="button" onClick={() => setMostrarModalAgregar(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 font-bold py-2 px-3 rounded-xl text-xs transition-colors">Cancelar</button>
                <button type="submit" className="flex-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-2 px-3 rounded-xl text-xs transition-colors shadow-sm shadow-blue-500/10">Registrar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: CONFIGURACIÓN ORIGINAL */}
      {deviceAConfigurar && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#151824] border border-gray-100 dark:border-gray-800 w-full max-w-sm rounded-2xl p-5 shadow-xl text-gray-900 dark:text-white space-y-4">
            
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3">
              <div>
                <h2 className="text-sm font-bold">Ajustes Automáticos</h2>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">Modificar: {formNombre}</p>
              </div>
              <button onClick={() => setDeviceAConfigurar(null)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 font-bold text-xs">✕</button>
            </div>

            <form onSubmit={guardarConfiguracion} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Nombre</label>
                  <input type="text" value={formNombre} onChange={(e) => setFormNombre(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Ubicación</label>
                  <select value={formZona} onChange={(e) => setFormZona(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none">
                    <option value="Sala de estar">Sala de estar</option>
                    <option value="Cocina">Cocina</option>
                    <option value="Baño">Baño</option>
                    <option value="Lavandería">Lavandería</option>
                    <option value="Dormitorio">Dormitorio</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-blue-50/40 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-900/10 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">Horario Programado</span>
                  <input type="checkbox" checked={formScheduleEnabled} onChange={(e) => setFormScheduleEnabled(e.target.checked)} className="w-4 h-4 accent-blue-600 cursor-pointer" />
                </div>
                <div className={`grid grid-cols-2 gap-2 transition-opacity ${formScheduleEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                  <div>
                    <label className="block text-[9px] font-semibold text-gray-400 mb-0.5">Hora Encendido</label>
                    <input type="time" value={formStartTime} onChange={(e) => setFormStartTime(e.target.value)} className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2 py-1 text-xs font-bold" />
                  </div>
                  <div>
                    <label className="block text-[9px] font-semibold text-gray-400 mb-0.5">Hora Apagado</label>
                    <input type="time" value={formEndTime} onChange={(e) => setFormEndTime(e.target.value)} className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2 py-1 text-xs font-bold" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Umbral Máximo de Consumo</label>
                <div className="relative">
                  <input type="number" value={formThreshold} onChange={(e) => setFormThreshold(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none" required />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400">W</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                <button type="button" onClick={() => setDeviceAConfigurar(null)} className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 font-bold py-2 px-3 rounded-xl text-xs transition-colors">Cancelar</button>
                <button type="submit" className="flex-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-2 px-3 rounded-xl text-xs transition-colors shadow-sm shadow-blue-500/10">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
