import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setInitialized(true);
  }, []);

  const login = async (email, password) => {
    const mockUser = {
      id: '1',
      name: 'Usuario Demo',
      email,
      has2FA: false,
    };

    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', 'mock-jwt-token');
    setUser(mockUser);
    setIsAuthenticated(true);
    setInitialized(true);
  };

  const register = async (name, email, password, phone) => {
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone,
      has2FA: false,
    };

    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', 'mock-jwt-token');
    setUser(mockUser);
    setIsAuthenticated(true);
    setInitialized(true);
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  const verify2FA = async (code) => {
    return code === '12456';
  };

  const enable2FA = async () => {
    // Lógica para activar 2FA
  };

  // NUEVA FUNCIÓN: Recuperación de contraseña integrada
  const forgotPassword = async (email) => {
    // Simulamos una llamada asíncrona a un backend (espera de 1 segundo)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Aquí puedes meter la petición real en el futuro, por ejemplo:
    // await axios.post('/api/auth/forgot-password', { email });
    
    console.log(`Correo de recuperación enviado exitosamente a: ${email}`);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        initialized,
        login,
        register,
        logout,
        verify2FA,
        enable2FA,
        forgotPassword, // La exponemos en el proveedor para que LoginPage la use
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
