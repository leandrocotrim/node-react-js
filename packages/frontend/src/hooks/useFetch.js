import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook: wraps fetch with loading/error/data state.
 * Demonstrates SoC: components don't manage fetch state directly.
 * Note: for most cases, prefer Apollo Client (GraphQL) or RTK Query.
 * This hook is for direct REST calls (e.g. auth endpoint).
 */
export const useFetch = (url, options = {}) => {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const res = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data = await res.json();
      setState({ data, loading: false, error: null });
    } catch (err) {
      setState({ data: null, loading: false, error: err.message });
    }
  }, [url]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { execute(); }, [execute]);

  return { ...state, refetch: execute };
};
