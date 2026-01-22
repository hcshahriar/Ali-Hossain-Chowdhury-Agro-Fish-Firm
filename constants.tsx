
import React from 'react';
import { Category, Product, OrderStatus, Order } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fresh Rui Fish (Large)',
    category: Category.FISH,
    price: 350,
    stock: 50,
    description: 'Freshly harvested Rui fish from our local ponds in Habiganj. Size ranges from 1.5kg to 2.5kg.',
    image: 'https://picsum.photos/seed/fish1/400/300'
  },
  {
    id: '2',
    name: 'Tilapia Fish (Medium)',
    category: Category.FISH,
    price: 180,
    stock: 120,
    description: 'High-quality hybrid Tilapia, farm-raised with organic feed.',
    image: 'https://picsum.photos/seed/fish2/400/300'
  },
  {
    id: '3',
    name: 'Deshi Bull (Fattened)',
    category: Category.COW,
    price: 85000,
    stock: 5,
    description: 'Healthy local deshi bull, grass-fed and naturally fattened for Qurbani or commercial sale.',
    image: 'https://picsum.photos/seed/cow1/400/300'
  },
  {
    id: '4',
    name: 'Organic Paddy Feed',
    category: Category.AGRICULTURE,
    price: 45,
    stock: 500,
    description: 'Specially formulated organic feed for cattle and poultry. 1kg pack.',
    image: 'https://picsum.photos/seed/agri1/400/300'
  },
  {
    id: '5',
    name: 'Premium Fish Pellets',
    category: Category.AGRICULTURE,
    price: 65,
    stock: 200,
    description: 'Growth-enhancing sinking pellets for various fish species.',
    image: 'https://picsum.photos/seed/agri2/400/300'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Rahim Ali',
    customerPhone: '01712345678',
    items: [
      { productId: '1', productName: 'Fresh Rui Fish (Large)', quantity: 2, price: 350 }
    ],
    totalAmount: 700,
    status: OrderStatus.COMPLETED,
    createdAt: new Date().toISOString()
  }
];

export const BUSINESS_INFO = {
  name: 'Ali Hossain Chowdhury Agro Fish Firm',
  owner: 'Ali Hossain Chowdhury',
  location: 'Habiganj, Bangladesh',
  whatsapp: '+8801723293080',
  phone: '01723293080',
  address: 'Sadar Road, Habiganj, Sylhet Division, Bangladesh',
  googleMapsLink: 'https://maps.app.goo.gl/N1C9VDxdq9wodp3Z8'
};
