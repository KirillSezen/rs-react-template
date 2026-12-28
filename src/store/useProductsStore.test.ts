import { describe, expect, it } from 'vitest';
import {
  selectBagCount,
  selectBagItems,
  selectBagTotal,
  useProductsStore,
} from './useProductsStore';

describe('useProductsStore', () => {
  it('computes bag items, count, and subtotal via selectors', () => {
    const state = useProductsStore.getState();

    expect(selectBagItems(state).map((p) => p.name)).toEqual(['Sunday Mug', 'Golden Hour Candle']);
    expect(selectBagCount(state)).toBe(2);
    expect(selectBagTotal(state)).toBe(56);
  });

  it('increments, decrements, sets quantity, and clamps below zero', () => {
    const store = useProductsStore.getState();

    store.increment(2);
    expect(useProductsStore.getState().quantities[2]).toBe(1);

    store.decrement(0);
    store.decrement(0);
    expect(useProductsStore.getState().quantities[0]).toBe(0);

    store.setQuantity(1, 3);
    expect(useProductsStore.getState().quantities[1]).toBe(3);

    store.setQuantity(1, -5);
    expect(useProductsStore.getState().quantities[1]).toBe(0);
  });

  it('toggles modal flag without writing products or isBagOpen to localStorage', () => {
    useProductsStore.getState().openBag();
    expect(useProductsStore.getState().isBagOpen).toBe(true);

    const saved = JSON.parse(window.localStorage.getItem('cart-storage') ?? 'null');
    expect(saved).toEqual({
      state: { quantities: { 0: 1, 1: 1 } },
      version: 0,
    });

    useProductsStore.getState().closeBag();
    expect(useProductsStore.getState().isBagOpen).toBe(false);
  });
});
