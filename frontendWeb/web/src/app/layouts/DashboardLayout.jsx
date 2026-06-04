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
        <main className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top_right,_rgba(24,102,193,0.08),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(135,206,235,0.08),_transparent_22%)] dark:bg-[#07080f] p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
