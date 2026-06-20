import { renderHook, act } from '@testing-library/react';
import { useDebounce } from './useDebounce';

jest.useFakeTimers();

describe('useDebounce', () => {
  it('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('hello', 300));
    expect(result.current).toBe('hello');
  });

  it('does not update before delay has elapsed', () => {
    const { result, rerender } = renderHook(({ val }) => useDebounce(val, 300), {
      initialProps: { val: 'hello' },
    });
    rerender({ val: 'world' });
    expect(result.current).toBe('hello');
  });

  it('updates after delay has elapsed', () => {
    const { result, rerender } = renderHook(({ val }) => useDebounce(val, 300), {
      initialProps: { val: 'hello' },
    });
    rerender({ val: 'world' });
    act(() => jest.advanceTimersByTime(300));
    expect(result.current).toBe('world');
  });

  it('cancels pending update if value changes again before delay', () => {
    const { result, rerender } = renderHook(({ val }) => useDebounce(val, 300), {
      initialProps: { val: 'a' },
    });
    rerender({ val: 'b' });
    act(() => jest.advanceTimersByTime(200));
    rerender({ val: 'c' });
    act(() => jest.advanceTimersByTime(300));
    expect(result.current).toBe('c');
  });
});
