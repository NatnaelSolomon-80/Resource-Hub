import { Outlet, Navigate } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';

export function AdminLayout() {
  const { user, loading } = useContext(AuthContext);
  const [collapsed, setCollapsed] = useState(false);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#dde5f1]">Loading...</div>;

  if (!user || user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#d8e1ee] p-0 font-sans xl:h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(37,99,235,0.14),_transparent_26%)]" />
      <div className="relative flex min-h-screen xl:h-screen">
        <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
        <main className="flex-1 overflow-y-auto bg-[linear-gradient(180deg,#e4eaf4_0%,#dde5f1_45%,#d6dfec_100%)]">
          <div className="mx-auto h-full max-w-[1600px] px-6 py-6 lg:px-8 lg:py-7">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
