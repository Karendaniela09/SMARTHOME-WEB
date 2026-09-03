import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../app/contexts/AuthContext.jsx"; // Importamos el contexto de autenticación

const opcionesMenu = [
  { nombre: 'Dashboard', ruta: "/consumption", icono: "📊" },
  { nombre: 'Dispositivos', ruta: "/devices", icono: "📱" },
  { nombre: 'Reportes', ruta: "/reports", icono: "📈" },
  { nombre: 'Configuración', ruta: "/settings", icono: "⚙️" },
];

export const Sidebar = () => {
  // Estado para controlar si el menú está colapsado o expandido
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  
  // Extraemos la función logout del estado global para alterar el flujo reactivo
  const { logout } = useAuth();

  // Función corregida para cerrar sesión y alterar el flujo reactivo global
  const handleLogout = () => {
    console.log("Cerrando sesión de forma segura y completa...");
    
    // 1. Limpiamos el estado global del AuthContext (borrará localStorage internamente)
    logout();

    // 2. Limpiamos almacenamiento residual si existiera
    sessionStorage.clear();

    // 3. Redirige a la pantalla de inicio/registro y bloquea el botón "Atrás"
    navigate("/", { replace: true });
  };

  return (
    <aside
      className={`bg-white dark:bg-[#151824] border-r border-gray-200 dark:border-gray-800/50 min-h-screen p-4 transition-all duration-300 flex flex-col justify-between ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* ==================== SECCIÓN SUPERIOR: LOGO Y MENÚ ==================== */}
      <div>
        {/* BOTÓN HAMBURGUESA Y TÍTULO SMART HOME */}
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors"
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

          {!isCollapsed && (
            <h2 className="text-xl font-extrabold text-[#4c3ff7] dark:text-indigo-400 select-none">
              SmartHome
            </h2>
          )}
        </div>

        {/* NAVEGACIÓN PRINCIPAL */}
        <nav className="space-y-1">
          {opcionesMenu.map((opcion) => (
            <Link
              key={opcion.ruta}
              to={opcion.ruta}
              className={`flex items-center p-3 rounded-xl group relative hover:bg-gray-50 dark:hover:bg-gray-800/50 text-gray-600 dark:text-gray-400 hover:text-[#4c3ff7] dark:hover:text-indigo-400 transition-colors ${
                isCollapsed ? "justify-center" : ""
              }`}
            >
              {/* Icono dinámico recuperado desde el array de configuración */}
              <span className="text-lg shrink-0">{opcion.icono}</span>

              {!isCollapsed && (
                <span className="ml-3 text-sm font-medium">
                  {opcion.nombre}
                </span>
              )}

              {/* Tooltip flotante si está colapsado */}
              {isCollapsed && (
                <div className="absolute left-full ml-4 p-2 bg-gray-800 dark:bg-gray-700 text-white text-xs rounded-md opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap z-50 shadow-lg">
                  {opcion.nombre}
                </div>
              )}
            </Link>
          ))}
        </nav>
      </div>

      {/* ==================== SECCIÓN INFERIOR: USUARIO Y SALIDA ==================== */}
      <div className="border-t border-gray-100 dark:border-gray-800/50 pt-4 flex flex-col gap-4">
        <div className={`flex items-center justify-between ${isCollapsed ? "flex-col gap-3" : ""}`}>
          
          {/* Info del Perfil */}
          <div className="flex items-center gap-3">
            {/* Avatar circular */}
            <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-[#4c3ff7] dark:text-indigo-300 flex items-center justify-center font-bold shrink-0">
              U
            </div>

            {!isCollapsed && (
              <div className="min-w-0 flex flex-col">
                <span className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">Usuario Demo</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 truncate">user@smarthome.com</span>
              </div>
            )}
          </div>

          {/* Botón Salir Rojo Real e Interactivo */}
          <button
            type="button"
            onClick={handleLogout}
            className="p-2.5 rounded-xl bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-500 dark:text-red-400 transition-colors flex items-center justify-center relative group"
            title="Cerrar sesión"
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

            {/* Tooltip flotante en hover (cuando está colapsado) */}
            {isCollapsed && (
              <div className="absolute left-full ml-4 p-2 bg-red-600 text-white text-xs rounded-md opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap z-50 shadow-lg">
                Cerrar sesión
              </div>
            )}
          </button>

        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
