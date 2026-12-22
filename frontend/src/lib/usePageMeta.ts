import { useEffect } from 'react';

const SUFFIX = 'Shivakar Architects';

function setMeta(selector: string, attr: string, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

// Per-page <title>, description and Open Graph tags (client-side replacement for Next metadata).
export default function usePageMeta(title?: string, description?: string, image?: string): void {
  useEffect(() => {
    const full = title ? `${title} — ${SUFFIX}` : `${SUFFIX} — Architecture, Interiors & Design`;
    document.title = full;
    setMeta('meta[property="og:title"]', 'property', 'og:title', full);
    if (description) {
      setMeta('meta[name="description"]', 'name', 'description', description);
      setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    }
    if (image) setMeta('meta[property="og:image"]', 'property', 'og:image', image);
  }, [title, description, image]);
}
