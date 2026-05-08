import { createContext, useContext, useState, useEffect } from 'react';

const OfflineContext = createContext(undefined);

export const OfflineProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingSync, setPendingSync] = useState(0);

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

  useEffect(() => {
    const stored = localStorage.getItem('pendingSync');
    if (stored) {
      setPendingSync(JSON.parse(stored).length || 0);
    }
  }, []);

  const syncData = async () => {
    if (!isOnline) return;

    const pending = localStorage.getItem('pendingSync');
    if (pending) {
      const items = JSON.parse(pending);
      setPendingSync(items.length);

      setTimeout(() => {
        localStorage.removeItem('pendingSync');
        setPendingSync(0);
      }, 1000);
    }
  };

  return (
    <OfflineContext.Provider value={{ isOnline, pendingSync, syncData }}>
      {children}
    </OfflineContext.Provider>
  );
};

export const useOffline = () => {
  const context = useContext(OfflineContext);
  if (context === undefined) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
};
