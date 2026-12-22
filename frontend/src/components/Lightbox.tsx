import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

type OpenLightboxFn = (list: string[], index: number) => void;

const LightboxContext = createContext<OpenLightboxFn>(() => {});
export const useLightbox = () => useContext(LightboxContext);

interface LightboxState {
  list: string[];
  i: number;
  open: boolean;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<LightboxState>({ list: [], i: 0, open: false });
  const pathname = useLocation().pathname;

  const step = (d: number) =>
    setS(v => ({
      ...v,
      i: v.list.length ? (v.i + d + v.list.length) % v.list.length : 0,
    }));
  const close = () => setS(v => ({ ...v, open: false }));

  useEffect(close, [pathname]);

  useEffect(() => {
    if (!s.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [s.open]);

  return (
    <LightboxContext.Provider
      value={(list, i) => setS({ list, i, open: true })}
    >
      {children}
      <div
        id="lb"
        className={s.open ? 'open' : ''}
        onClick={e => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button type="button" className="x" aria-label="Close" onClick={close}>
          ×
        </button>
        <button type="button" className="l" aria-label="Previous" onClick={() => step(-1)}>
          ‹
        </button>
        {s.list[s.i] && <img src={s.list[s.i]} alt="" />}
        <button type="button" className="r" aria-label="Next" onClick={() => step(1)}>
          ›
        </button>
      </div>
    </LightboxContext.Provider>
  );
}
