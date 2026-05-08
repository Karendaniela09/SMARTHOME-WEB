import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../lib/i18n.js';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { OfflineProvider } from './contexts/OfflineContext.jsx';
import { LoginPage } from '../modules/auth/pages/LoginPage.jsx';
import { DashboardPage } from '../modules/consumption/pages/DashboardPage.jsx';
import { Consumption } from './pages/Consumption.jsx';
import { Devices } from './pages/Devices.jsx';
import { Reports } from './pages/Reports.jsx';
import { Notifications } from './pages/Notifications.jsx';
import { Homes } from './pages/Homes.jsx';
import { Settings } from './pages/Settings.jsx';
import { DashboardLayout } from './layouts/DashboardLayout.jsx';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  // wait until auth finishes initializing to avoid redirecting prematurely
  const { initialized } = useAuth();
  if (!initialized) return null;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, initialized } = useAuth();
  if (!initialized) return null;
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="devices" element={<Devices />} />
        <Route path="consumption" element={<Consumption />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="homes" element={<Homes />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <OfflineProvider>
          <AuthProvider>
            <AppRoutes />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#1a1a1a',
                  color: '#e5e5e5',
                },
              }}
            />
          </AuthProvider>
        </OfflineProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
