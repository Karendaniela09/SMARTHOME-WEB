import { useState, useEffect } from 'react';

export const OfflineBanner = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="bg-[#fffbeb] text-[#92400e] dark:bg-[#78350f] dark:text-[#fde68a] px-4 py-2 text-sm border-b border-[#f59e0b] shadow-sm">
      <span className="mr-2">🌐</span>
      Sin conexión a internet. Trabajando en modo offline.
    </div>
  );
};
