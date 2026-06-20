import { useState, useEffect } from 'react';

/**
 * Custom hook: delays updating value until delay ms has passed with no new value.
 * Classic debounce pattern — good for search inputs.
 */
export const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};
