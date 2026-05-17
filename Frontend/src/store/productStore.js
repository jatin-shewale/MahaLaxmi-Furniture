import { create } from 'zustand';
import { getProducts, getProductById } from '../services/api';

const useProductStore = create((set) => ({
  products: [],
  currentProduct: null,
  loading: false,
  error: null,
  
  fetchProducts: async (filters = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await getProducts(filters);
      set({ products: response.data, loading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || error.message, loading: false });
    }
  },
  
  fetchProductById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await getProductById(id);
      set({ currentProduct: response.data, loading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || error.message, loading: false });
    }
  },
  
  setCurrentProduct: (product) => set({ currentProduct: product }),
  
  clearCurrentProduct: () => set({ currentProduct: null }),
}));

export default useProductStore;
