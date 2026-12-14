import { renderHook, act } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  it('returns initialValue when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', ['default']));
    expect(result.current[0]).toEqual(['default']);
  });

  it('reads existing valid JSON from localStorage on mount', () => {
    localStorage.setItem('test-key', JSON.stringify({ count: 42 }));

    const { result } = renderHook(() => useLocalStorage('test-key', { count: 0 }));

    expect(result.current[0]).toEqual({ count: 42 });
  });

  it('updates state and persists new value to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));

    act(() => {
      result.current[1]('updated');
    });

    expect(result.current[0]).toBe('updated');
    expect(JSON.parse(localStorage.getItem('test-key')!)).toBe('updated');
  });

  it('falls back to initialValue when stored JSON is corrupted', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    localStorage.setItem('test-key', '{invalid-json');

    const { result } = renderHook(() => useLocalStorage('test-key', 'fallback'));

    expect(result.current[0]).toBe('fallback');
    expect(warnSpy).toHaveBeenCalled();
  });

  it('applies sanitize function when hydrating data', () => {
    localStorage.setItem('test-key', JSON.stringify([1, 'bad', 2]));

    const sanitizeNumbers = (raw: unknown): number[] =>
      Array.isArray(raw) ? raw.filter((x): x is number => typeof x === 'number') : [];

    const { result } = renderHook(() => useLocalStorage<number[]>('test-key', [], sanitizeNumbers));

    expect(result.current[0]).toEqual([1, 2]);
  });
});
