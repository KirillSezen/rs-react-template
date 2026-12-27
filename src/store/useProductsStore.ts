import { create } from 'zustand';
import productsData from './products.json';

export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  alt: string;
}

interface ProductsState {
  products: Product[];
}

export const useProductsStore = create<ProductsState>(() => ({
  products: productsData,
}));
