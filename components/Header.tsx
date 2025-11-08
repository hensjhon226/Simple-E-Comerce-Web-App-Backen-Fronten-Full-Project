
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { SunIcon, MoonIcon, ShoppingCartIcon, HeartIcon, UserCircleIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Header: React.FC = () => {
  const { theme, toggleTheme, user, logout, cart, t, language, setLanguage, currency, setCurrency } = useAppContext();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const navLinks = (
    <>
      <Link to="/" className="hover:text-primary-500 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('home')}</Link>
      {user?.role === 'admin' && <Link to="/admin" className="hover:text-primary-500 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('admin_dashboard')}</Link>}
      {user && <Link to="/orders" className="hover:text-primary-500 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('my_orders')}</Link>}
    </>
  );

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              GeminiThreads
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks}
          </nav>
          
          <div className="flex items-center space-x-3">
            {/* Language and Currency selectors */}
            <div className="hidden sm:flex items-center space-x-2">
              <select value={language} onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')} className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md text-sm p-1">
                <option value="en">EN</option>
                <option value="hi">HI</option>
              </select>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as 'USD' | 'INR')} className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md text-sm p-1">
                <option value="USD">USD</option>
                <option value="INR">INR</option>
              </select>
            </div>

            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              {theme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
            </button>
            <Link to="/wishlist" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <HeartIcon className="h-6 w-6" />
            </Link>
            <Link to="/cart" className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <ShoppingCartIcon className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <div className="relative group">
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <UserCircleIcon className="h-6 w-6" />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 rounded-md shadow-lg py-1 hidden group-hover:block">
                {user ? (
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">{t('logout')}</button>
                ) : (
                  <Link to="/login" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">{t('login')}</Link>
                )}
              </div>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
            {navLinks}
            <div className="flex items-center space-x-2 pt-4">
              <select value={language} onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')} className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md text-sm p-1">
                <option value="en">EN</option>
                <option value="hi">HI</option>
              </select>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as 'USD' | 'INR')} className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md text-sm p-1">
                <option value="USD">USD</option>
                <option value="INR">INR</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
