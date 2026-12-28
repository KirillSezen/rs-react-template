import { create } from 'zustand';
import productsData from './products.json';
import { persist } from 'zustand/middleware';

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
  quantities: Record<number, number>;
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  setQuantity: (id: number, qty: number) => void;
  increment: (id: number) => void;
  decrement: (id: number) => void;
}

export const useProductsStore = create<ProductsState>()(
  persist(
    (set) => ({
      products: productsData,
      quantities: { 0: 1, 1: 1 },
      isBagOpen: false,
      openBag: () => set({ isBagOpen: true }),
      closeBag: () => set({ isBagOpen: false }),
      setQuantity: (id, qty) =>
        set((state) => ({
          quantities: {
            ...state.quantities,
            [id]: Math.max(0, qty),
          },
        })),
      increment: (id) =>
        set((state) => ({
          quantities: {
            ...state.quantities,
            [id]: (state.quantities[id] ?? 0) + 1,
          },
        })),
      decrement: (id) =>
        set((state) => ({
          quantities: {
            ...state.quantities,
            [id]: Math.max(0, (state.quantities[id] ?? 0) - 1),
          },
        })),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ quantities: state.quantities }),
    },
  ),
);

export const selectBagItems = (state: ProductsState) =>
  state.products.filter((product) => (state.quantities[product.id] ?? 0) > 0);

export const selectBagCount = (state: ProductsState) =>
  selectBagItems(state).reduce((sum, product) => sum + state.quantities[product.id], 0);

export const selectBagTotal = (state: ProductsState) =>
  selectBagItems(state).reduce(
    (sum, product) => sum + product.price * state.quantities[product.id],
    0,
  );
