import React from 'react';
import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Layers, 
  Image as ImageIcon, 
  Settings as SettingsIcon, 
  LogOut, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import { cn } from '../lib/utils';

const AdminLayout = () => {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user || !isAdmin) return <Navigate to="/admin" replace />;

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Categories', path: '/admin/categories', icon: Layers },
    { name: 'Hero Slider', path: '/admin/slider', icon: ImageIcon },
    { name: 'Site Settings', path: '/admin/settings', icon: SettingsIcon },
  ];

  const handleLogout = () => auth.signOut();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-blue-900 text-white p-8 sticky top-0 h-screen shadow-2xl">
        <div className="mb-12 flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-xl">
            <Package size={24} className="text-blue-400" />
          </div>
          <h1 className="text-xl font-black tracking-tight">LicenseProlk Admin</h1>
        </div>

        <nav className="flex-grow space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition-all group",
                location.pathname === item.path 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                  : "text-blue-200 hover:bg-white/5 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} />
                {item.name}
              </div>
              <ChevronRight size={16} className={cn(
                "transition-transform",
                location.pathname === item.path ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              )} />
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold text-blue-200 hover:bg-red-500/10 hover:text-red-400 transition-all"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-blue-900 text-white p-4 z-[70] flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-2">
          <Package size={20} className="text-blue-400" />
          <span className="font-black">LicenseProlk Admin</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-white/10 rounded-lg">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-blue-900 p-8 pt-24 animate-in slide-in-from-left duration-300">
          <nav className="space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 rounded-2xl text-lg font-bold transition-all",
                  location.pathname === item.path ? "bg-blue-600 text-white" : "text-blue-200"
                )}
              >
                <item.icon size={24} />
                {item.name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-4 px-6 py-4 rounded-2xl text-lg font-bold text-red-400 w-full text-left"
            >
              <LogOut size={24} />
              Sign Out
            </button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow p-4 lg:p-12 pt-24 lg:pt-12">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
