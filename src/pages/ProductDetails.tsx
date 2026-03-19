import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Phone, CheckCircle2, ShieldCheck, Zap, Headphones, ArrowLeft, Share2 } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { formatPrice, cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, categories, settings } = useSettings();
  const [product, setProduct] = useState(products.find(p => p.id === id));
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    const found = products.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setActiveImage(found.imageUrl);
    }
  }, [id, products]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/products" className="text-blue-600 font-bold">Back to Products</Link>
      </div>
    );
  }

  const category = categories.find(c => c.id === product.categoryId);
  const images = [product.imageUrl, ...(product.imageGallery || [])];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium mb-8 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-6">
          <div className="aspect-square bg-white rounded-3xl border border-gray-100 p-12 flex items-center justify-center shadow-sm overflow-hidden">
            <img
              src={activeImage}
              alt={product.name}
              className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={cn(
                    "aspect-square bg-white rounded-xl border-2 p-4 flex items-center justify-center transition-all",
                    activeImage === img ? "border-blue-600 shadow-md" : "border-gray-100 hover:border-blue-200"
                  )}
                >
                  <img src={img} alt="" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {category?.name || 'Software'}
              </span>
              {product.isFeatured && (
                <span className="bg-amber-50 text-amber-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Featured
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-4 leading-tight">{product.name}</h1>
            <p className="text-xl text-gray-500 leading-relaxed">{product.shortDescription}</p>
          </div>

          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-black text-blue-900">{formatPrice(product.price)}</span>
              <span className="text-blue-600 text-sm font-bold mb-1.5 uppercase tracking-widest">Official License</span>
            </div>
            
            <a
              href={`tel:${settings?.contactPhone}`}
              className="flex items-center justify-center gap-3 w-full bg-blue-600 text-white px-8 py-5 rounded-2xl text-xl font-black hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95"
            >
              <Phone size={24} />
              {product.callActionText || 'Call to Order Now'}
            </a>
            <p className="text-center text-blue-600/70 text-sm mt-4 font-medium">
              Call us directly at <span className="font-bold">{settings?.contactPhone}</span> to get your license key.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100">
              <ShieldCheck className="text-green-500" size={24} />
              <span className="text-sm font-bold text-gray-700">100% Genuine</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100">
              <Zap className="text-blue-500" size={24} />
              <span className="text-sm font-bold text-gray-700">Instant Delivery</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Key Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="text-blue-600 shrink-0 mt-0.5" size={16} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full Description */}
      <div className="mt-24 max-w-4xl">
        <h2 className="text-3xl font-black text-blue-900 mb-8 pb-4 border-b border-gray-100">Product Overview</h2>
        <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed">
          <ReactMarkdown>{product.fullDescription}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
