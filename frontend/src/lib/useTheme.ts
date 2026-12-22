import { useEffect, useState } from 'react';
import type { ThemeMode } from '@/types';

export function useTheme(): ThemeMode {
  const get = (): ThemeMode =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light'
      ? 'light'
      : 'dark';

  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    setTheme(get());
    const mo = new MutationObserver(() => setTheme(get()));
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => mo.disconnect();
  }, []);

  return theme;
}
