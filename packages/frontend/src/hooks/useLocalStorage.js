import { useState } from 'react';

/**
 * Custom hook: persists state to localStorage.
 * Falls back gracefully when localStorage is unavailable (SSR).
 */
export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    const valueToStore = value instanceof Function ? value(storedValue) : value;
    setStoredValue(valueToStore);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch {
        // Silently fail if storage is full
      }
    }
  };

  return [storedValue, setValue];
};
