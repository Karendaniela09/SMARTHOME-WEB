import React, { useState } from 'react';

const Energy = () => {
  // 1. ESTADO INTERACTIVO: Controla qué filtro de tiempo está activo
  const [timeFilter, setTimeFilter] = useState('24h');

  // 2. DATOS DINÁMICOS: Cambian automáticamente según el botón presionado (24h, 7d, 30d)
  const roomData = {
    '24h': [
      { name: 'Sala de Estar', devices: '5 dispositivos', consumption: '12.4 kWh', percentage: '45% del total', color: 'bg-blue-600' },
      { name: 'Cocina', devices: '3 dispositivos', consumption: '8.2 kWh', percentage: '30% del total', color: 'bg-emerald-500' },
      { name: 'Dormitorio Principal', devices: '2 dispositivos', consumption: '4.1 kWh', percentage: '15% del total', color: 'bg-orange-500' }
    ],
    '7d': [
      { name: 'Sala de Estar', devices: '5 dispositivos', consumption: '85.3 kWh', percentage: '42% del total', color: 'bg-blue-600' },
      { name: 'Cocina', devices: '3 dispositivos', consumption: '62.1 kWh', percentage: '31% del total', color: 'bg-emerald-500' },
      { name: 'Dormitorio Principal', devices: '2 dispositivos', consumption: '34.6 kWh', percentage: '17% del total', color: 'bg-orange-500' }
    ],
    '30d': [
      { name: 'Sala de Estar', devices: '5 dispositivos', consumption: '364.2 kWh', percentage: '44% del total', color: 'bg-blue-600' },
      { name: 'Cocina', devices: '3 dispositivos', consumption: '248.0 kWh', percentage: '30% del total', color: 'bg-emerald-500' },
      { name: 'Dormitorio Principal', devices: '2 dispositivos', consumption: '132.5 kWh', percentage: '16% del total', color: 'bg-orange-500' }
    ]
  };

  return (
    // mt-0 y pt-2 eliminan márgenes fantasmas superiores para que todo suba bien
    <div className="w-full min-h-screen bg-[#f4f5f9] dark:bg-[#0f111a] p-4 sm:p-6 font-sans antialiased mt-0 pt-2">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* ================= HEADER SUPERIOR BIEN ALINEADO ================= */}
        <div className="flex flex-row justify-between items-center w-full bg-white dark:bg-[#151824] p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/40">
          
          {/* Título a la izquierda */}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1e1e2f] dark:text-white m-0">
              Panel de Control
            </h1>
          </div>
          
          {/* Selector 24h-7d-30d a la derecha e interactivo */}
          <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl border border-gray-200/50 dark:border-gray-700/30 shadow-inner">
            {['24h', '7d', '30d'].map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)} // Cambia los datos en tiempo real al hacer clic
                className={`px-3 sm:px-4 py-1.5 text-xs font-bold rounded-lg transition-all duration-150 ${
                  timeFilter === filter
                    ? 'bg-white dark:bg-[#1f2335] text-gray-900 dark:text-white shadow-sm scale-105'
                    : 'text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

        </div>

        {/* ================= DESGLOSE POR HABITACIÓN (ABAJO DE LA CABECERA) ================= */}
        <div className="bg-white dark:bg-[#151824] p-5 sm:p-6 rounded-3xl border border-gray-100 dark:border-gray-800/50 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-[#1e1e2f] dark:text-white">
              Desglose por Habitación
            </h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Detalle comparativo de uso energético por ambiente
            </p>
          </div>

          {/* Renderizado dinámico según el filtro de tiempo activo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {roomData[timeFilter].map((room, index) => (
              <div key={index} className="space-y-2.5">
                
                {/* Info de la Habitación */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${room.color}`}></span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200">
                        {room.name}
                      </h4>
                      <span className="text-[10px] text-gray-400 block mt-0.5">
                        {room.devices}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-black text-gray-900 dark:text-white">
                    {room.consumption}
                  </span>
                </div>

                {/* Barra de Progreso */}
                <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`${room.color} h-full rounded-full transition-all duration-300`} 
                    style={{ width: room.percentage.split('%')[0] + '%' }}
                  ></div>
                </div>

                {/* Porcentaje */}
                <div className="text-right">
                  <span className="text-[10px] font-semibold text-gray-400">
                    {room.percentage}
                  </span>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Energy;
