import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Headphones, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import { useSettings } from '../context/SettingsContext';
import { cn } from '../lib/utils';

const Home = () => {
  const { products, categories, settings } = useSettings();
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  const trustBadges = [
    { icon: ShieldCheck, title: 'Official Licenses', desc: '100% genuine software keys' },
    { icon: Zap, title: 'Fast Delivery', desc: 'Get your license instantly' },
    { icon: Headphones, title: 'Expert Support', desc: '24/7 technical assistance' },
  ];

  const steps = [
    { number: '01', title: 'Choose Product', desc: 'Browse our extensive catalog of official software licenses.' },
    { number: '02', title: 'Contact Us', desc: 'Call or message us to confirm your order and payment.' },
    { number: '03', title: 'Get License', desc: 'Receive your official license key via email or WhatsApp.' },
  ];

  return (
    <div className="space-y-24 pb-24">
      <HeroSlider />

      {/* Trust Badges */}
      <section className={cn(
        "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
        "mt-12 md:-mt-12"
      )}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trustBadges.map((badge, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-6 group hover:border-blue-100 transition-all">
              <div className="bg-blue-50 p-4 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <badge.icon size={32} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{badge.title}</h3>
                <p className="text-sm text-gray-500">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-blue-900 mb-4">Top Categories</h2>
            <p className="text-gray-500 max-w-xl">Explore our wide range of software solutions categorized for your convenience.</p>
          </div>
          <Link to="/products" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Categories <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(0, 4).map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all text-center"
            >
              <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-50 transition-colors">
                <CheckCircle2 className="text-blue-600" size={32} />
              </div>
              <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-blue-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-blue-900 mb-6">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Hand-picked premium software licenses at the best prices in Sri Lanka.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold shadow-md hover:shadow-xl transition-all border border-blue-100"
            >
              Explore All Products <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-900 rounded-[2.5rem] p-12 md:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800 rounded-full blur-3xl -mr-48 -mt-48 opacity-50" />
          
          <div className="relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-black mb-6">How to Order?</h2>
              <p className="text-blue-200 max-w-xl mx-auto text-lg">Getting your official license is easier than ever. Follow these simple steps.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {steps.map((step, i) => (
                <div key={i} className="relative text-center">
                  <div className="text-8xl font-black text-white/5 absolute -top-12 left-1/2 -translate-x-1/2 select-none">
                    {step.number}
                  </div>
                  <div className="bg-blue-800 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl border border-white/10">
                    <span className="text-2xl font-bold">{step.number}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-blue-100/70 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <a
                href={`tel:${settings?.contactPhone}`}
                className="inline-flex items-center gap-3 bg-white text-blue-900 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-2xl hover:-translate-y-1"
              >
                <Phone size={24} />
                Order Now: {settings?.contactPhone || 'Call Us'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
