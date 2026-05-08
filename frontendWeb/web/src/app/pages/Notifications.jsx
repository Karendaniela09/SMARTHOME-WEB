import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const Notifications = () => {
  const { t } = useTranslation();
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'highConsumption',
      title: t('notifications.highConsumption'),
      message: 'El consumo en la zona "Sala de estar" está 30% por encima de lo normal',
      timestamp: new Date(Date.now() - 5 * 60000),
      read: false,
    },
    {
      id: '2',
      type: 'tariffChange',
      title: t('notifications.tariffChange'),
      message: 'La tarifa valle estará activa en 2 horas (00:00 - 08:00)',
      timestamp: new Date(Date.now() - 15 * 60000),
      read: false,
    },
    {
      id: '3',
      type: 'deviceOffline',
      title: t('notifications.deviceOffline'),
      message: 'El dispositivo "Sensor de temperatura - Cocina" está desconectado',
      timestamp: new Date(Date.now() - 30 * 60000),
      read: true,
    },
    {
      id: '4',
      type: 'info',
      title: 'Recomendación de ahorro',
      message: 'Puedes ahorrar hasta € 15/mes activando el modo eco en tu aire acondicionado',
      timestamp: new Date(Date.now() - 60 * 60000),
      read: true,
    },
    {
      id: '5',
      type: 'highConsumption',
      title: t('notifications.highConsumption'),
      message: 'Consumo diario ha superado el límite establecido de 25 kWh',
      timestamp: new Date(Date.now() - 2 * 3600000),
      read: true,
    },
  ]);

  const markAsRead = (id) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const deleteAll = () => {
    setNotifications([]);
  };

  const getNotificationMeta = (type) => {
    const map = {
      highConsumption: {
        color: 'border-gray-200 bg-transparent dark:bg-transparent',
        iconColor: 'text-gray-500 dark:text-gray-400',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364-.707.707M6.343 17.657l-.707.707M17.657 17.657l.707.707M6.343 6.343l-.707-.707" />
          </svg>
        ),
      },
      deviceOffline: {
        color: 'border-gray-200 bg-transparent dark:bg-transparent',
        iconColor: 'text-gray-500 dark:text-gray-400',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m6 4v1a2 2 0 01-2 2H8a2 2 0 01-2-2v-1" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8V7a5 5 0 00-10 0v1" />
          </svg>
        ),
      },
      tariffChange: {
        color: 'border-gray-200 bg-transparent dark:bg-transparent',
        iconColor: 'text-gray-500 dark:text-gray-400',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-3.314 0-6 1.79-6 4s2.686 4 6 4 6-1.79 6-4-2.686-4-6-4z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12v4" />
          </svg>
        ),
      },
      info: {
        color: 'border-gray-200 bg-transparent dark:bg-transparent',
        iconColor: 'text-gray-500 dark:text-gray-400',
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m0-4h.01" />
          </svg>
        ),
      },
    };
    return map[type] || map.info;
  };

  const formatTimestamp = (date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 60) {
      return `Hace ${minutes} min`;
    } else if (hours < 24) {
      return `Hace ${hours} h`;
    } else {
      return date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-sans font-bold text-gray-900 dark:text-white flex items-center gap-3">
            {t('notifications.title')}
            {unreadCount > 0 && <span className="bg-red-400 text-white text-sm font-medium px-2.5 py-0.5 rounded-full">{unreadCount}</span>}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Alertas y notificaciones del sistema</p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && <button onClick={markAllAsRead} className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-xl transition-colors text-sm">{t('notifications.markAsRead')}</button>}
          {notifications.length > 0 && <button onClick={deleteAll} className="bg-transparent border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 font-medium py-2 px-4 rounded-xl transition-colors text-sm">{t('notifications.deleteAll')}</button>}
        </div>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => {
          const meta = getNotificationMeta(notification.type);
              return (
                <div key={notification.id} className={`bg-white dark:bg-gray-800 rounded-xl shadow p-5 border-l-4 ${meta.color} ${!notification.read ? 'ring-1 ring-indigo-100 dark:ring-indigo-900' : ''}`} role="article">
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 ${meta.iconColor}`}>{meta.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <h3 className="font-sans font-semibold text-gray-800 dark:text-gray-100">{notification.title}</h3>
                    {!notification.read && <span className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0 mt-2" />}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-3 text-sm">{notification.message}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{formatTimestamp(notification.timestamp)}</span>
                    <div className="flex gap-3">
                      {!notification.read && (
                        <button onClick={() => markAsRead(notification.id)} className="text-sm text-blue-500 dark:text-blue-300 hover:underline">{t('notifications.markAsRead')}</button>
                      )}
                      <button onClick={() => deleteNotification(notification.id)} className="text-sm text-gray-500 dark:text-gray-400 hover:underline">{t('common.delete')}</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4"></div>
            <p className="text-gray-500 dark:text-gray-400">No tienes notificaciones en este momento</p>
          </div>
        )}
      </div>
    </div>
  );
};
