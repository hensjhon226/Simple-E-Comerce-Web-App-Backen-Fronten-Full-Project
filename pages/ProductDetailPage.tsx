
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockProducts } from '../data/products';
import { useAppContext } from '../hooks/useAppContext';
import Rating from '../components/Rating';
import { HeartIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import NotFoundPage from './NotFoundPage';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { formatCurrency, addToCart, addToWishlist, removeFromWishlist, isInWishlist, t } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  const product = mockProducts.find(p => p.id === Number(id));

  if (!product) {
    return <NotFoundPage />;
  }
  
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={product.imageUrl} alt={product.name} className="w-full rounded-lg object-cover aspect-square" />
        </div>
        <div>
          <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline mb-2 inline-block">&larr; Back to Products</Link>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-4">{product.category}</p>
          <div className="flex items-center mb-4">
            <Rating value={product.rating} />
            <span className="ml-2 text-gray-600 dark:text-gray-300">({product.reviews} {t('reviews')})</span>
          </div>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-4">{formatCurrency(product.price)}</p>
          <p className="mb-6 leading-relaxed">{product.description}</p>
          
          <div className="mb-6">
            <span className={`font-semibold ${product.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {product.stock > 0 ? t('in_stock') : t('out_of_stock')}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <label htmlFor="quantity" className="font-semibold">{t('quantity')}:</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-20 p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCartIcon className="w-6 h-6"/>
              {t('add_to_cart')}
            </button>
            <button 
              onClick={handleWishlistClick}
              className="flex-1 border border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400 py-3 px-6 rounded-md font-semibold hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors flex items-center justify-center gap-2"
            >
              {isWishlisted ? <HeartIconSolid className="w-6 h-6 text-red-500" /> : <HeartIcon className="w-6 h-6" />}
              {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
