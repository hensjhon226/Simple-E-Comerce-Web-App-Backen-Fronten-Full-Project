
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Link } from 'react-router-dom';
import { ShoppingCartIcon, TrashIcon } from '@heroicons/react/24/outline';

const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart, formatCurrency, t } = useAppContext();

  return (
    <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6">{t('wishlist')}</h1>
      {wishlist.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl mb-4">Your wishlist is empty.</p>
          <Link to="/" className="bg-primary-600 text-white py-2 px-6 rounded-md font-semibold hover:bg-primary-700 transition-colors">
            {t('continue_shopping')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map(product => (
            <div key={product.id} className="border dark:border-gray-700 rounded-lg overflow-hidden flex flex-col">
              <Link to={`/product/${product.id}`}>
                <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
              </Link>
              <div className="p-4 flex-grow flex flex-col">
                <h3 className="font-semibold text-lg flex-grow">{product.name}</h3>
                <p className="text-primary-600 dark:text-primary-400 font-bold my-2">{formatCurrency(product.price)}</p>
                <div className="mt-auto space-y-2">
                   <button 
                    onClick={() => addToCart(product)}
                    className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-primary-700 transition-colors"
                  >
                    <ShoppingCartIcon className="w-5 h-5" />
                    {t('add_to_cart')}
                  </button>
                  <button 
                    onClick={() => removeFromWishlist(product.id)}
                    className="w-full flex items-center justify-center gap-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-md font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                     <TrashIcon className="w-5 h-5" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
