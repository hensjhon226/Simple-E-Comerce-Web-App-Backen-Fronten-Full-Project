
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Link } from 'react-router-dom';

const OrderHistoryPage: React.FC = () => {
  const { orders, formatCurrency, user } = useAppContext();

  if (!user) {
    return (
      <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold">Please log in to view your orders.</h2>
        <Link to="/login" className="mt-4 inline-block bg-primary-600 text-white py-2 px-6 rounded-md font-semibold hover:bg-primary-700 transition-colors">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl mb-4">You have not placed any orders yet.</p>
          <Link to="/" className="bg-primary-600 text-white py-2 px-6 rounded-md font-semibold hover:bg-primary-700 transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="border dark:border-gray-700 rounded-lg overflow-hidden">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold">Order ID: {order.id}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Date: {new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="font-semibold">Total: {formatCurrency(order.total)}</p>
                  <p className={`text-sm text-right font-medium ${order.status === 'Delivered' ? 'text-green-500' : 'text-yellow-500'}`}>{order.status}</p>
                </div>
              </div>
              <div className="p-4 space-y-4">
                {order.items.map(item => (
                  <div key={item.id} className="flex items-center gap-4">
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity} - {formatCurrency(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
