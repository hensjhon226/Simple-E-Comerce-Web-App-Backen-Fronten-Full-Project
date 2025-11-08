
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../hooks/useAppContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { ArrowUpRightIcon, ShoppingBagIcon, UserGroupIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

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


const DashboardPage: React.FC = () => {
    const { orders } = useAppContext();

    // Mock data for analytics
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const totalUsers = 2; // Mocked
    const topSellingProducts = [
        { name: 'Classic Crewneck T-Shirt', sales: 15 },
        { name: 'Wireless Bluetooth Headphones', sales: 12 },
        { name: 'Modern Leather Backpack', sales: 8 },
    ];

    const chartData = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        datasets: [
            {
                label: 'Monthly Sales',
                data: [1200, 1900, 3000, 5000, 2300, 3200],
                backgroundColor: 'rgba(59, 130, 246, 0.5)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: true,
                text: 'Sales Analytics',
            },
        },
    };

    const StatCard = ({ title, value, icon, change }: { title: string, value: string, icon: React.ReactNode, change?: string }) => (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="flex items-center">
                <div className="p-3 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-300">
                    {icon}
                </div>
                <div className="ml-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
                    <p className="text-2xl font-semibold">{value}</p>
                </div>
            </div>
            {change && <div className="mt-4 flex items-center text-sm text-green-500"><ArrowUpRightIcon className="w-4 h-4 mr-1"/> {change} vs last month</div>}
        </div>
    );

    return (
        <AdminLayout>
            <div className="space-y-8">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={<CurrencyDollarIcon className="w-6 h-6"/>} change="+12.5%"/>
                    <StatCard title="Total Orders" value={totalOrders.toString()} icon={<ShoppingBagIcon className="w-6 h-6"/>} change="+5.2%"/>
                    <StatCard title="Total Users" value={totalUsers.toString()} icon={<UserGroupIcon className="w-6 h-6"/>} change="+2.1%"/>
                </div>

                {/* Chart and Top Products */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                        <Bar options={chartOptions} data={chartData} />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-lg font-semibold mb-4">Top Selling Products</h3>
                        <ul className="space-y-4">
                            {topSellingProducts.map(product => (
                                <li key={product.name} className="flex justify-between">
                                    <span>{product.name}</span>
                                    <span className="font-semibold">{product.sales} sales</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default DashboardPage;
