
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { TrashIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, cartTotal, formatCurrency, t } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6">{t('shopping_cart')}</h1>
      {cart.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl mb-4">{t('cart_empty')}</p>
          <Link to="/" className="bg-primary-600 text-white py-2 px-6 rounded-md font-semibold hover:bg-primary-700 transition-colors">
            {t('continue_shopping')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 border dark:border-gray-700 rounded-lg">
                  <div className="flex items-center gap-4">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-gray-500 dark:text-gray-400">{formatCurrency(item.price)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border dark:border-gray-600 rounded-md">
                      <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="p-2 disabled:opacity-50" disabled={item.quantity <= 1}><MinusIcon className="w-4 h-4" /></button>
                      <span className="px-3">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="p-2"><PlusIcon className="w-4 h-4" /></button>
                    </div>
                    <p className="font-semibold w-24 text-right">{formatCurrency(item.price * item.quantity)}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-500">
                      <TrashIcon className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span>{t('subtotal')}</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <hr className="my-4 dark:border-gray-600" />
              <div className="flex justify-between font-bold text-lg">
                <span>{t('total')}</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full mt-6 bg-primary-600 text-white py-3 rounded-md font-semibold hover:bg-primary-700 transition-colors"
              >
                {t('proceed_to_checkout')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
