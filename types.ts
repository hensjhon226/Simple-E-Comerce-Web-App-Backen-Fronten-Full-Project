
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  description: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Order {
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    status: 'Pending' | 'Shipped' | 'Delivered';
    customerName: string;
}