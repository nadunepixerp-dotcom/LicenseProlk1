import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, X } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories } = useSettings();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const activeCategory = searchParams.get('category') || 'all';

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || product.categoryId === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, activeCategory]);

  const handleCategoryChange = (id: string) => {
    if (id === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', id);
    }
    setSearchParams(searchParams);
    setIsFilterOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
        <div>
          <h1 className="text-4xl font-black text-blue-900 mb-4">Software Products</h1>
          <p className="text-gray-500">Find the perfect official license for your needs.</p>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow sm:min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
            />
          </div>
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 px-6 py-3.5 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all md:hidden"
          >
            <SlidersHorizontal size={20} />
            Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className={cn(
          "lg:w-64 space-y-8 lg:block",
          isFilterOpen ? "fixed inset-0 z-[60] bg-white p-8 overflow-y-auto" : "hidden"
        )}>
          {isFilterOpen && (
            <div className="flex justify-between items-center mb-8 lg:hidden">
              <h2 className="text-2xl font-bold">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)} className="p-2 bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>
          )}

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Filter size={16} className="text-blue-600" />
              Categories
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => handleCategoryChange('all')}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  activeCategory === 'all' 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all",
                    activeCategory === category.id 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-900 rounded-2xl p-6 text-white space-y-4">
            <h4 className="font-bold">Need Help?</h4>
            <p className="text-xs text-blue-200 leading-relaxed">Not sure which license is right for you? Contact our experts for free advice.</p>
            <a
              href={`tel:${useSettings().settings?.contactPhone}`}
              className="block text-center bg-white text-blue-900 py-3 rounded-xl text-sm font-bold hover:bg-blue-50 transition-all"
            >
              Call Now
            </a>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={32} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('all');
                }}
                className="mt-8 text-blue-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
