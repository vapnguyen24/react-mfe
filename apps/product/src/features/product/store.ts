import { create } from 'zustand';
import type { Product } from '@mfe/types';
import { getProductsApi, getProductByIdApi } from './api';

interface ProductStore {
  products: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCategory: string;

  fetchProducts: () => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  setSearch: (query: string) => void;
  setCategory: (category: string) => void;
  getFilteredProducts: () => Product[];
}

export const useProductStore = create<ProductStore>()((set, get) => ({
  products: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
  searchQuery: '',
  selectedCategory: '',

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const products = await getProductsApi();
      set({ products, isLoading: false });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Failed to load products', isLoading: false });
    }
  },

  fetchProductById: async (id: string) => {
    set({ isLoading: true, error: null, selectedProduct: null });
    try {
      const product = await getProductByIdApi(id);
      set({ selectedProduct: product, isLoading: false });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Product not found', isLoading: false });
    }
  },

  setSearch: (query: string) => set({ searchQuery: query }),
  setCategory: (category: string) => set({ selectedCategory: category }),

  getFilteredProducts: () => {
    const { products, searchQuery, selectedCategory } = get();
    return products.filter(p => {
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  },
}));
