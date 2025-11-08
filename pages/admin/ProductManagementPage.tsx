
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockProducts } from '../../data/products';
import { Product } from '../../types';
import { useAppContext } from '../../hooks/useAppContext';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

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

const ProductManagementPage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const { formatCurrency } = useAppContext();

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };
    
    // In a real app, Add/Edit would open a modal or new page with a form.
    // For this simulation, we'll just show the actions.

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">Manage Products</h1>
                    <button className="bg-primary-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-primary-700">
                        Add New Product
                    </button>
                </div>
                
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead className="bg-gray-50 dark:bg-gray-700 text-left">
                            <tr>
                                <th className="p-4 font-semibold">Product Name</th>
                                <th className="p-4 font-semibold">Category</th>
                                <th className="p-4 font-semibold">Price</th>
                                <th className="p-4 font-semibold">Stock</th>
                                <th className="p-4 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id} className="border-b dark:border-gray-700">
                                    <td className="p-4 flex items-center gap-3">
                                        <img src={product.imageUrl} alt={product.name} className="w-12 h-12 object-cover rounded-md"/>
                                        {product.name}
                                    </td>
                                    <td className="p-4">{product.category}</td>
                                    <td className="p-4">{formatCurrency(product.price)}</td>
                                    <td className="p-4">{product.stock}</td>
                                    <td className="p-4">
                                        <div className="flex gap-2">
                                            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"><PencilIcon className="w-5 h-5"/></button>
                                            <button onClick={() => handleDelete(product.id)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
};

export default ProductManagementPage;
