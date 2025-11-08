import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';

const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, formatCurrency, addOrder, clearCart, t, user } = useAppContext();
  const navigate = useNavigate();

  const [shippingDetails, setShippingDetails] = useState({
    name: user?.name || '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingDetails(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would process payment here with Stripe, etc.
    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: cart,
      total: cartTotal,
      status: 'Pending' as const,
      customerName: shippingDetails.name,
    };
    addOrder(newOrder);
    clearCart();
    alert('Order placed successfully! (This is a simulation)');
    navigate('/orders');
  };

  if (cart.length === 0) {
      navigate('/');
      return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">{t('checkout')}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">{t('shipping_details')}</h2>
          <form onSubmit={handlePlaceOrder}>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">{t('full_name')}</label>
                <input type="text" id="name" name="name" value={shippingDetails.name} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium">{t('address')}</label>
                <input type="text" id="address" name="address" value={shippingDetails.address} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium">{t('city')}</label>
                <input type="text" id="city" name="city" value={shippingDetails.city} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
              </div>
               <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="postalCode" className="block text-sm font-medium">{t('postal_code')}</label>
                  <input type="text" id="postalCode" name="postalCode" value={shippingDetails.postalCode} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
                </div>
                <div>
                  <label htmlFor="country" className="block text-sm font-medium">{t('country')}</label>
                  <input type="text" id="country" name="country" value={shippingDetails.country} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-semibold mt-8 mb-6">{t('payment_details')}</h2>
            <div className="space-y-4">
               <div>
                <label htmlFor="cardNumber" className="block text-sm font-medium">{t('card_number')}</label>
                <input type="text" id="cardNumber" placeholder="xxxx xxxx xxxx xxxx" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="expiryDate" className="block text-sm font-medium">{t('expiry_date')}</label>
                  <input type="text" id="expiryDate" placeholder="MM/YY" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
                </div>
                <div>
                  <label htmlFor="cvv" className="block text-sm font-medium">{t('cvv')}</label>
                  <input type="text" id="cvv" placeholder="123" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600" />
                </div>
              </div>
            </div>
            <button type="submit" className="w-full mt-8 bg-primary-600 text-white py-3 rounded-md font-semibold hover:bg-primary-700 transition-colors">
              {t('place_order')} ({formatCurrency(cartTotal)})
            </button>
          </form>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 p-8 rounded-lg shadow-inner">
          <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md"/>
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p>{formatCurrency(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <hr className="my-6 border-gray-300 dark:border-gray-600"/>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">{t('subtotal')}</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
             <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2">
              <span>{t('total')}</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;