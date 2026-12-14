import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

beforeEach(() => {
  localStorage.clear();
});

describe('useLocalStorage', () => {
  it('returns the initial value', () => {
    const { result } = renderHook(() => useLocalStorage('test', 0));
    expect(result.current[0]).toBe(0);
  });

  it('restores a stored value', () => {
    localStorage.setItem('test', '20');
    const { result } = renderHook(() => useLocalStorage('test', 0));
    expect(result.current[0]).toBe(20);
  });

  it('persists state changes', () => {
    const { result } = renderHook(() => useLocalStorage('test', 0));
    act(() => {
      result.current[1](10);
    });
    expect(localStorage.getItem('test')).toBe('10');
  });

  it('handles invalid JSON', () => {
    localStorage.setItem('test', 'invalid');
    const { result } = renderHook(() => useLocalStorage('test', 0));
    expect(result.current[0]).toBe(0);
  });
});
