import { create } from "zustand";
import api from "@/lib/axios";

interface ProductStore {
  products: any[];
  fetchProducts: (limit?: number, skip?: number) => Promise<void>;
  searchProducts: (query: string) => Promise<void>;
  filterCategory: (category: string) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],

  // get products with pagination
  fetchProducts: async (limit = 10, skip = 0) => {
    set((state: any) => {
      if (state.products.length > 0 && skip === 0) {
        return state;
      }
      return state;
    });

    const res = await api.get(`/products?limit=${limit}&skip=${skip}`);
    set({ products: res.data.products });
  },

  // search products
  searchProducts: async (query) => {
    const res = await api.get(`/products/search?q=${query}`);
    set({ products: res.data.products });
  },

  // filter by category
  filterCategory: async (category) => {
    const res = await api.get(`/products/category/${category}`);
    set({ products: res.data.products });
  },
}));
