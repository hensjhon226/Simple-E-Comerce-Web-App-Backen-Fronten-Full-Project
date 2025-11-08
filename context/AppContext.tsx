import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, CartItem, Product, Order } from '../types';
import Loader from '../components/Loader';

type Theme = 'light' | 'dark';
type Language = 'en' | 'hi';
type Currency = 'USD' | 'INR';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatCurrency: (amount: number) => string;

  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;

  orders: Order[];
  addOrder: (order: Order) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

const USD_TO_INR_RATE = 83.5;

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [translations, setTranslations] = useState<Record<Language, Record<string, string>> | null>(null);
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'light');
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('language') as Language) || 'en');
  const [currency, setCurrency] = useState<Currency>(() => (localStorage.getItem('currency') as Currency) || 'USD');
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const storedWishlist = localStorage.getItem('wishlist');
    return storedWishlist ? JSON.parse(storedWishlist) : [];
  });
   const [orders, setOrders] = useState<Order[]>(() => {
    const storedOrders = localStorage.getItem('orders');
    return storedOrders ? JSON.parse(storedOrders) : [];
  });

  useEffect(() => {
    const fetchTranslations = async () => {
        try {
            const [enRes, hiRes] = await Promise.all([
                fetch('./locales/en.json'),
                fetch('./locales/hi.json'),
            ]);
            if (!enRes.ok || !hiRes.ok) {
                throw new Error('Failed to fetch translation files');
            }
            const en = await enRes.json();
            const hi = await hiRes.json();
            setTranslations({ en, hi });
        } catch (error) {
            console.error("Could not load translations:", error);
            // Fallback to prevent app crash
            setTranslations({ en: {}, hi: {} });
        }
    };
    fetchTranslations();
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => localStorage.setItem('language', language), [language]);
  useEffect(() => localStorage.setItem('currency', currency), [currency]);
  useEffect(() => localStorage.setItem('user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders]);

  const toggleTheme = () => setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  
  const t = useCallback((key: string) => {
    if (!translations) return key;
    return translations[language][key] || key;
  }, [language, translations]);
  
  const formatCurrency = useCallback((amount: number) => {
    const convertedAmount = currency === 'INR' ? amount * USD_TO_INR_RATE : amount;
    return new Intl.NumberFormat(language === 'hi' ? 'hi-IN' : 'en-US', {
      style: 'currency',
      currency: currency,
    }).format(convertedAmount);
  }, [currency, language]);

  const login = (user: User) => setUser(user);
  const logout = () => setUser(null);

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const updateCartQuantity = (productId: number, quantity: number) => {
    setCart(prevCart => {
      if (quantity <= 0) {
        return prevCart.filter(item => item.id !== productId);
      }
      return prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
    });
  };

  const clearCart = () => setCart([]);
  
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const addToWishlist = (product: Product) => {
    setWishlist(prev => prev.find(p => p.id === product.id) ? prev : [...prev, product]);
  };
  
  const removeFromWishlist = (productId: number) => {
    setWishlist(prev => prev.filter(p => p.id !== productId));
  };
  
  const isInWishlist = (productId: number) => wishlist.some(p => p.id === productId);

  const addOrder = (order: Order) => {
      setOrders(prevOrders => [order, ...prevOrders]);
  };

  if (!translations) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <Loader />
      </div>
    );
  }

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      language, setLanguage, t,
      currency, setCurrency, formatCurrency,
      user, login, logout,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartTotal,
      wishlist, addToWishlist, removeFromWishlist, isInWishlist,
      orders, addOrder,
    }}>
      {children}
    </AppContext.Provider>
  );
};