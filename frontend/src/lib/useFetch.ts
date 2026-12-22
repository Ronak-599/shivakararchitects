import { useEffect, useState } from 'react';

export interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: boolean;
}

export default function useFetch<T>(load: () => Promise<T>, deps: unknown[] = []): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({ data: null, loading: true, error: false });

  useEffect(() => {
    let live = true;
    setState(s => ({ ...s, loading: true }));
    load()
      .then(data => live && setState({ data, loading: false, error: false }))
      .catch(() => live && setState({ data: null, loading: false, error: true }));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
