import { sleep } from '@mfe/shared';
import type { Product } from '@mfe/types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Pro Mechanical Keyboard',
    description: 'Tactile switches, RGB backlighting, and a sturdy aluminum frame for serious typists.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80',
    category: 'Electronics',
    stock: 12,
    rating: 4.8,
    reviewCount: 234,
  },
  {
    id: '2',
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Up to 30-hour battery life, adaptive noise cancellation, and premium sound quality.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    category: 'Electronics',
    stock: 8,
    rating: 4.6,
    reviewCount: 512,
  },
  {
    id: '3',
    name: 'Ergonomic Office Chair',
    description: 'Lumbar support, breathable mesh back, and full adjustability for long work sessions.',
    price: 479.99,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80',
    category: 'Furniture',
    stock: 3,
    rating: 4.9,
    reviewCount: 89,
  },
  {
    id: '4',
    name: '4K UHD Monitor 27"',
    description: 'IPS panel, 144Hz refresh rate, HDR400 certified. Perfect for creative pros and gamers.',
    price: 599.99,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a573d5f5ea?w=600&q=80',
    category: 'Electronics',
    stock: 6,
    rating: 4.7,
    reviewCount: 167,
  },
  {
    id: '5',
    name: 'Minimalist Desk Lamp',
    description: 'Touch-dimming, USB-C charging port, and a sleek aluminum arm that adjusts to any angle.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    category: 'Accessories',
    stock: 25,
    rating: 4.4,
    reviewCount: 341,
  },
  {
    id: '6',
    name: 'Smart Webcam 4K',
    description: 'Auto-focus, HDR video, and built-in stereo microphones for crystal-clear video calls.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600&q=80',
    category: 'Electronics',
    stock: 14,
    rating: 4.5,
    reviewCount: 203,
  },
];

export async function getProductsApi(): Promise<Product[]> {
  await sleep(600);
  return MOCK_PRODUCTS;
}

export async function getProductByIdApi(id: string): Promise<Product> {
  await sleep(400);
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  if (!product) throw new Error(`Product ${id} not found`);
  return product;
}
