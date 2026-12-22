import { useLightbox } from './Lightbox';
import { fmtDate } from '@/lib/data';
import type { NewsItem } from '@/types';

export default function NewsClient({ news }: { news: NewsItem[] }) {
  const openLightbox = useLightbox();

  return (
    <div className="news-list" id="newslist">
      {news.map(n => {
        const gallery = n.gallery || [];
        if (!gallery.length) {
          return (
            <article key={n.id} className="row rv">
              <div>
                <span className="eyebrow">{n.tag}</span>
                <br />
                {n.label || fmtDate(n.date)}
              </div>
              <div>
                <h3>{n.title}</h3>
                <p style={{ color: 'var(--mute)', marginTop: 8 }}>{n.text}</p>
              </div>
              <div className="im">
                <img loading="lazy" src={n.img} alt={n.title} />
              </div>
            </article>
          );
        }

        const [lead, ...rest] = gallery;
        const open = (i: number) => () => openLightbox(gallery, i);
        return (
          <article key={n.id} className="thesis rv">
            <header className="thesis-head">
              <div className="thesis-meta">
                <span className="phil-eyebrow">{n.tag}</span>
                <span className="thesis-loc">{n.label || fmtDate(n.date)}</span>
              </div>
              <h2>{n.title}</h2>
              {n.subtitle && <p className="thesis-sub">{n.subtitle}</p>}
            </header>

            <button
              type="button"
              className="thesis-lead"
              aria-label="Enlarge lead render"
              onClick={open(0)}
            >
              <img src={lead} alt={`${n.title} — lead render`} />
              <span className="thesis-count">{gallery.length} plates · click to enlarge</span>
            </button>

            <div className="thesis-body">
              <div className="thesis-story">
                <p className="thesis-text">{n.text}</p>
                {n.highlights && n.highlights.length > 0 && (
                  <ol className="thesis-points">
                    {n.highlights.map((h, i) => (
                      <li key={h}>
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        <p>{h}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              {n.facts && n.facts.length > 0 && (
                <aside className="thesis-facts">
                  <h4>Thesis details</h4>
                  <dl>
                    {n.facts.map(f => (
                      <div key={f.k}>
                        <dt>{f.k}</dt>
                        <dd>{f.v}</dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              )}
            </div>

            {rest.length > 0 && (
              <div className="thesis-gallery">
                <h4>All plates</h4>
                <div className="thesis-grid">
                  {rest.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      aria-label={`Enlarge image ${i + 2}`}
                      onClick={open(i + 1)}
                    >
                      <img loading="lazy" src={src} alt={`${n.title} — ${i + 2}`} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
