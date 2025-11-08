
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/products';
import { useAppContext } from '../hooks/useAppContext';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const { t } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(200);
  const [minRating, setMinRating] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => ['All', ...new Set(mockProducts.map(p => p.category))], []);

  const filteredProducts = useMemo(() => {
    return mockProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price <= priceRange;
      const matchesRating = product.rating >= minRating;
      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });
  }, [searchTerm, selectedCategory, priceRange, minRating]);

  const suggestedProducts = useMemo(() => {
    if (!searchTerm) {
      return [];
    }
    return mockProducts
      .filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .slice(0, 5); // Limit to 5 suggestions
  }, [searchTerm]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setPriceRange(200);
    setMinRating(0);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Filters Sidebar */}
      <aside className="w-full md:w-1/4 lg:w-1/5">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg sticky top-24">
          <h2 className="text-xl font-semibold mb-4">{t('product')} Filters</h2>
          
          {/* Search */}
          <div ref={searchContainerRef} className="relative mb-4">
            <input
              type="text"
              placeholder={t('search_placeholder')}
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={() => setShowSuggestions(searchTerm.length > 0)}
              autoComplete="off"
              className="w-full p-2 pl-10 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            
            {showSuggestions && suggestedProducts.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border dark:border-gray-600 rounded-md shadow-lg z-10 max-h-80 overflow-y-auto">
                <ul>
                  {suggestedProducts.map(product => (
                    <li key={product.id}>
                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => {
                          setSearchTerm(product.name);
                          setShowSuggestions(false);
                        }}
                        className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover rounded" />
                        <span className="flex-1">{product.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">{t('all_categories')}</h3>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full p-2 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">{t('price_range')}</h3>
            <input
              type="range"
              min="0"
              max="200"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-center">${priceRange}</div>
          </div>

          {/* Rating Filter */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">{t('rating')}</h3>
            <div className="flex justify-between">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setMinRating(star)}
                  className={`text-2xl ${minRating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <button onClick={clearFilters} className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition-colors">
            {t('clear_filters')}
          </button>
        </div>
      </aside>

      {/* Product Grid */}
      <main className="w-full md:w-3/4 lg:w-4/5">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold">No products found</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Try adjusting your filters.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
