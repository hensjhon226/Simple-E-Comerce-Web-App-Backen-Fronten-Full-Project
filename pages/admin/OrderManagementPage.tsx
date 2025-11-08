import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../hooks/useAppContext';
import { Order } from '../../types';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const AdminLayout: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <div className="flex flex-col md:flex-row gap-8">
    <aside className="w-full md:w-1/4 lg:w-1/5">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg sticky top-24">
        <h2 className="text-xl font-semibold mb-4">Admin Menu</h2>
        <nav className="flex flex-col space-y-2">
          <Link to="/admin" className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">Dashboard</Link>
          <Link to="/admin/products" className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">Products</Link>
          <Link to="/admin/orders" className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">Orders</Link>
        </nav>
      </div>
    </aside>
    <main className="w-full md:w-3/4 lg:w-4/5">{children}</main>
  </div>
);

const OrderManagementPage: React.FC = () => {
  const { orders: initialOrders, formatCurrency } = useAppContext();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [searchTerm, setSearchTerm] = useState('');

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status: Order['status']) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'Shipped': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
      case 'Delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  const filteredOrders = useMemo(() => {
    if (!searchTerm) {
      return orders;
    }
    const lowercasedFilter = searchTerm.toLowerCase();
    return orders.filter(order =>
      order.id.toLowerCase().includes(lowercasedFilter) ||
      (order.customerName && order.customerName.toLowerCase().includes(lowercasedFilter))
    );
  }, [orders, searchTerm]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Manage Orders</h1>

        <div className="relative">
            <input
              type="text"
              placeholder="Search by Order ID or Customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-1/2 lg:w-1/3 p-2 pl-10 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
        
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-x-auto">
          <table className="w-full table-auto">
            <thead className="bg-gray-50 dark:bg-gray-700 text-left">
              <tr>
                <th className="p-4 font-semibold">Order ID</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Total</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? filteredOrders.map(order => (
                <tr key={order.id} className="border-b dark:border-gray-700">
                  <td className="p-4 font-mono text-sm">{order.id}</td>
                  <td className="p-4">{new Date(order.date).toLocaleDateString()}</td>
                  <td className="p-4">{order.customerName || 'N/A'}</td>
                  <td className="p-4">{formatCurrency(order.total)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select 
                      value={order.status} 
                      onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                      className="p-1 border rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-sm"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="text-center p-8 text-gray-500 dark:text-gray-400">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default OrderManagementPage;