// Adds custom jest-dom matchers (toBeInTheDocument, toHaveTextContent, ...) to Vitest's expect.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { useProductsStore } from './src/store/useProductsStore';

beforeEach(() => {
  window.localStorage.clear();
  useProductsStore.setState({
    quantities: { 0: 1, 1: 1 },
    isBagOpen: false,
  });
});

afterEach(() => {
  cleanup();
});
