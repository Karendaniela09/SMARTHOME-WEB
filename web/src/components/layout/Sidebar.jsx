import React, { useState } from "react";
import { Link } from "react-router-dom";

const opcionesMenu = [
  { nombre: 'Dashboard', ruta: "/consumption", icono: "⚡" },
  { nombre: 'Dispositivos', ruta: "/devices", icono: "📍" },
  { nombre: 'Reportes', ruta: "/reports", icono: "📋" },
  { nombre: "Configuración", ruta: "/settings", icono: "⚙️" },
];

export const Sidebar = () => {
  // Estado para controlar si el menú está colapsado o expandido
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Función simulada para cerrar sesión de verdad
  const handleLogout = () => {
    console.log("Cerrando sesión de forma segura...");
    // Aquí puedes añadir tu lógica: localStorage.clear(), redirigir, etc.
    alert("Cerrando sesión...");
  };

  return (
    <aside 
      className={`bg-white border-r min-h-screen p-4 flex flex-col justify-between transition-all duration-300 relative select-none ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* ================= SECCIÓN SUPERIOR: LOGO Y NAVEGACIÓN ================= */}
      <div>
        {/* BOTÓN HAMBURGUESA Y TÍTULO SMART HOME */}
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded hover:bg-gray-100 text-gray-600 focus:outline-none flex items-center justify-center shrink-0"
            title={isCollapsed ? "Expandir menú" : "Colapsar menú"}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          {/* Título SmartHome con azul bonito */}
          {!isCollapsed && (
            <h2 className="text-xl font-extrabold text-[#4c3ff7] tracking-tight whitespace-nowrap animate-fadeIn m-0">
              SmartHome
            </h2>
          )}
        </div>

        {/* NAVEGACIÓN PRINCIPAL CON TOOLTIPS EN HOVER */}
        <nav className="space-y-1">
          {opcionesMenu.map((opcion) => (
            <Link
              key={opcion.ruta}
              to={opcion.ruta}
              className={`flex items-center rounded transition-all duration-200 hover:bg-gray-100 p-2.5 relative group ${
                isCollapsed ? "justify-center" : "justify-start"
              }`}
            >
              {/* Icono siempre visible */}
              <span className="text-lg shrink-0 flex items-center justify-center w-6 h-6">
                {opcion.icono}
              </span>
              
              {/* Texto en modo expandido */}
              {!isCollapsed && (
                <span className="ml-3 text-sm font-medium text-gray-700 whitespace-nowrap">
                  {opcion.nombre}
                </span>
              )}

              {/* TOOLTIP: Flota a la derecha al pasar el mouse solo si está colapsado */}
              {isCollapsed && (
                <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-md">
                  {opcion.nombre}
                  <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900"></div>
                </div>
              )}
            </Link>
          ))}
        </nav>
      </div>

      {/* ================= SECCIÓN INFERIOR: USUARIO Y CERRAR SESIÓN (CORREGIDA) ================= */}
      <div className="border-t border-gray-100 pt-4 mt-auto w-full overflow-hidden">
        <div className={`flex ${isCollapsed ? "flex-col items-center gap-4" : "flex-row items-center justify-between gap-2"} w-full`}>
          
          {/* Info del Perfil */}
          <div className="flex items-center gap-3 min-w-0">
            {/* Avatar circular */}
            <div className="w-9 h-9 rounded-full bg-[#4c3ff7]/10 flex items-center justify-center text-[#4c3ff7] font-bold shrink-0 border border-[#4c3ff7]/20">
              U
            </div>
            {/* Texto de usuario (Se destruye del DOM por completo al colapsar para que no empuje el diseño) */}
            {!isCollapsed && (
              <div className="min-w-0 flex flex-col">
                <span className="text-xs font-bold text-gray-800 truncate leading-tight">Usuario Demo</span>
                <span className="text-[10px] text-gray-400 truncate mt-0.5 leading-tight">user@smarthome.com</span>
              </div>
            )}
          </div>

          {/* Botón Salir Rojo Real e Interactivo */}
          <button
            type="button"
            onClick={handleLogout}
            className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-all flex items-center justify-center shrink-0 relative group border border-rose-100 active:scale-95"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>

            {/* Tooltip flotante en hover (sirve tanto colapsado como expandido como guía visual rápida) */}
            <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-rose-600 text-white text-xs font-semibold rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-md">
              Cerrar sesión
              <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-rose-600"></div>
            </div>
          </button>

        </div>
      </div>

    </aside>
  );
};

export default Sidebar;
