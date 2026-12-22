import { useEffect } from 'react';

// fades in .rv elements and starts the .isteps timeline, including ones rendered later
export default function useReveal(): void {
  useEffect(() => {
    const watch = (cls: string, threshold: number) =>
      new IntersectionObserver(
        (es, io) =>
          es.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add(cls);
              io.unobserve(e.target);
            }
          }),
        { threshold },
      );

    const rv = watch('in', 0.12);
    const go = watch('go', 0.3);

    const scan = () => {
      document.querySelectorAll('.rv:not(.in)').forEach(el => rv.observe(el));
      document.querySelectorAll('.isteps:not(.go)').forEach(el => go.observe(el));
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      rv.disconnect();
      go.disconnect();
    };
  }, []);
}
