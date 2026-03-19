import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import { useSettings } from '../context/SettingsContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { settings } = useSettings();

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
      <Link to={`/products/${product.id}`} className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        {product.isFeatured && (
          <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
            Featured
          </div>
        )}
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          <Link to={`/products/${product.id}`} className="block group-hover:text-blue-600 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
          </Link>
          <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-auto pt-6 border-t border-gray-50">
          <div className="flex items-center justify-between mb-6">
            <span className="text-2xl font-black text-blue-900">{formatPrice(product.price)}</span>
            <Link to={`/products/${product.id}`} className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1 group/link">
              Details <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </div>

          <a
            href={`tel:${settings?.contactPhone}`}
            className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white px-4 py-3.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Phone size={16} />
            {product.callActionText || 'Call to Order'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
