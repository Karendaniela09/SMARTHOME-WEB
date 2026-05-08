import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../components/layout/Sidebar.jsx';
import { Navbar } from '../../components/layout/Navbar.jsx';
import { OfflineBanner } from '../../components/layout/OfflineBanner.jsx';

export const DashboardLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <OfflineBanner />
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-[#f5f5f5] dark:bg-[#0f0f0f]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
