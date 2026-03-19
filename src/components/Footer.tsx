import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, ShieldCheck } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const Footer = () => {
  const { settings, categories } = useSettings();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="space-y-6">
          <Link to="/" className="text-2xl font-bold text-white">
            LicenseProlk
          </Link>
          <p className="text-sm leading-relaxed">
            Your trusted partner for official software licenses. We provide fast delivery and professional support for all your software needs.
          </p>
          <div className="flex items-center gap-4">
            {settings?.socialLinks?.facebook && (
              <a href={settings.socialLinks.facebook} className="hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            )}
            {settings?.socialLinks?.twitter && (
              <a href={settings.socialLinks.twitter} className="hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            )}
            {settings?.socialLinks?.instagram && (
              <a href={settings.socialLinks.instagram} className="hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-bold mb-6">Categories</h3>
          <ul className="space-y-4 text-sm">
            {categories.slice(0, 5).map((category) => (
              <li key={category.id}>
                <Link to={`/products?category=${category.id}`} className="hover:text-white transition-colors">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-white font-bold mb-6">Contact Us</h3>
          <div className="flex items-start gap-3 text-sm">
            <Phone size={18} className="text-blue-500 shrink-0" />
            <a href={`tel:${settings?.contactPhone}`} className="hover:text-white transition-colors">
              {settings?.contactPhone || 'Call Us'}
            </a>
          </div>
          <div className="flex items-start gap-3 text-sm">
            <Mail size={18} className="text-blue-500 shrink-0" />
            <a href={`mailto:${settings?.contactEmail}`} className="hover:text-white transition-colors">
              {settings?.contactEmail || 'Email Us'}
            </a>
          </div>
          <div className="flex items-start gap-3 text-sm">
            <MapPin size={18} className="text-blue-500 shrink-0" />
            <span>{settings?.contactAddress || 'Our Address'}</span>
          </div>
          <div className="pt-4">
            <div className="flex items-center gap-2 bg-gray-800 p-3 rounded-lg border border-gray-700">
              <ShieldCheck className="text-green-500" size={20} />
              <span className="text-xs font-medium text-white">100% Genuine Licenses</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>{settings?.footerText || `© ${new Date().getFullYear()} LicenseProlk. All rights reserved.`}</p>
        <div className="flex items-center gap-6">
          <Link to="/admin" className="text-gray-500 hover:text-gray-400 transition-colors">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
