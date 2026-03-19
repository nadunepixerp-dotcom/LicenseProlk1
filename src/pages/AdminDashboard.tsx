import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Layers, Image as ImageIcon, Phone, ArrowRight, TrendingUp, Settings as SettingsIcon } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { formatPrice, cn } from '../lib/utils';

const AdminDashboard = () => {
  const { products, categories, heroSlides, settings } = useSettings();

  const stats = [
    { name: 'Total Products', value: products.length, icon: Package, color: 'bg-blue-500', link: '/admin/products' },
    { name: 'Total Categories', value: categories.length, icon: Layers, color: 'bg-emerald-500', link: '/admin/categories' },
    { name: 'Slider Images', value: heroSlides.length, icon: ImageIcon, color: 'bg-amber-500', link: '/admin/slider' },
    { name: 'Contact Number', value: settings?.contactPhone || 'Not Set', icon: Phone, color: 'bg-indigo-500', link: '/admin/settings' },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black text-blue-900 mb-2">Dashboard Overview</h1>
          <p className="text-gray-500">Welcome back! Here's what's happening with LicenseProlk.</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-lg text-green-600">
            <TrendingUp size={20} />
          </div>
          <span className="text-sm font-bold text-gray-700">System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            to={stat.link}
            className="group bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg", stat.color)}>
              <stat.icon size={28} />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">{stat.name}</p>
            <div className="flex items-end justify-between">
              <span className="text-4xl font-black text-blue-900">{stat.value}</span>
              <div className="bg-gray-50 p-2 rounded-lg text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                <ArrowRight size={20} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Products */}
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-xl font-black text-blue-900">Recent Products</h3>
            <Link to="/admin/products" className="text-sm font-bold text-blue-600 hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {products.slice(0, 5).map((product) => (
              <div key={product.id} className="p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 shrink-0">
                  <img src={product.imageUrl} alt="" className="max-w-[80%] max-h-[80%] object-contain" />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="font-bold text-gray-900 truncate">{product.name}</h4>
                  <p className="text-xs text-gray-500">{categories.find(c => c.id === product.categoryId)?.name || 'Uncategorized'}</p>
                </div>
                <span className="font-black text-blue-900 text-sm">{formatPrice(product.price)}</span>
              </div>
            ))}
            {products.length === 0 && (
              <div className="p-12 text-center text-gray-400 italic">No products yet.</div>
            )}
          </div>
        </div>

        {/* Quick Settings */}
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 space-y-8">
          <h3 className="text-xl font-black text-blue-900">Quick Settings</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-6 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-3 rounded-xl text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Contact Number</p>
                  <p className="text-lg font-black text-blue-900">{settings?.contactPhone || 'Not Set'}</p>
                </div>
              </div>
              <Link to="/admin/settings" className="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:shadow-md transition-all">
                Change
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Analytics</p>
                <span className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold",
                  settings?.isAnalyticsEnabled ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                )}>
                  {settings?.isAnalyticsEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Site Title</p>
                <p className="text-sm font-bold text-gray-900 truncate">{settings?.siteTitle || 'LicenseProlk'}</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Link
              to="/admin/settings"
              className="flex items-center justify-center gap-2 w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl"
            >
              <SettingsIcon size={20} />
              Manage All Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
