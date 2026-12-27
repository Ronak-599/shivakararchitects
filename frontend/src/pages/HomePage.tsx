import { Link } from 'react-router-dom';
import BuildProcess from '@/components/BuildProcess';
import Card from '@/components/Card';
import Hero from '@/components/Hero';
import { CURRENT_SITES, FEATURED } from '@/data/site';
import { fmtDate, sectors } from '@/lib/data';
import { useProjects } from '@/context/ProjectsContext';
import useFetch from '@/lib/useFetch';
import { fetchNews } from '@/lib/api';
import usePageMeta from '@/lib/usePageMeta';

function Placeholder({ loading, count }: { loading: boolean; count: number }) {
  if (!loading) return <p className="empty-note">Projects couldn’t be loaded right now. Please refresh in a moment.</p>;
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skel" aria-hidden="true" />
      ))}
    </>
  );
}

export default function HomePage() {
  usePageMeta(
    undefined,
    'At Shivakar Architects, we design timeless spaces where elegance meets functionality across architecture, interiors, engineering and construction.',
  );
  const pState = useProjects();
  const projects = pState.data ?? [];
  const pending = pState.loading;
  const news = useFetch(fetchNews).data ?? [];
  const featured = FEATURED.map(id => projects.find(p => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );
  const inProgress = CURRENT_SITES.map(id => projects.find(p => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );
  const thesisNews = news.filter(n => n.tag.toLowerCase().includes('thesis'));
  const visibleNews = (thesisNews.length ? thesisNews : news).slice(0, 1);

  return (
    <>
      {/* Hold the hero's space while projects load, or the process section shows first
          and stays in view when the hero is inserted above it */}
      {featured.length > 0 ? <Hero slides={featured} /> : pending && <div className="hero" aria-hidden="true" />}
      <BuildProcess />
      <section className="intro">
        <aside className="rv intro-aside">
          <div className="phil-eyebrow">Studio</div>
          <dl className="intro-meta">
            <div>
              <dt>Principal</dt>
              <dd>
                Ar. Prajwal Sanjay Pawar
                <small>M.Arch, Boston Architectural College</small>
              </dd>
            </div>
            <div>
              <dt>Disciplines</dt>
              <dd>Architecture · Interiors · Engineering · Construction</dd>
            </div>
            {projects.length > 0 && (
              <div>
                <dt>Portfolio</dt>
                <dd>
                  {projects.length} Works across {sectors(projects).length} Sectors
                </dd>
              </div>
            )}
          </dl>
          <Link className="link intro-cta" to="/studio">
            Explore the studio →
          </Link>
        </aside>
        <div className="rv studio-intro">
          <h2>Shivakar Architects</h2>
          <p className="big">
            Architecture is more than creating spaces. It is about shaping experiences.
          </p>
          <p>
            At Shivakar Architects, we design timeless spaces where elegance meets
            functionality, and every detail reflects a distinct vision. We transform
            aspirations into thoughtfully crafted environments.
          </p>
          <ul className="intro-pillars" aria-label="Core design pillars">
            <li>
              <span>01</span>Space
            </li>
            <li>
              <span>02</span>Nature
            </li>
            <li>
              <span>03</span>Materials
            </li>
            <li>
              <span>04</span>Human needs
            </li>
          </ul>
        </div>
      </section>
      {(pending || pState.error || featured.length > 0) && <section style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <h2>Featured projects</h2>
          <Link className="link" to="/projects">
            All projects
          </Link>
        </div>
        <div className="feature" id="feature">
          {featured.map(p => (
            <Card key={p.id} p={p} />
          ))}
          {featured.length === 0 && <Placeholder loading={pending} count={2} />}
        </div>
      </section>}
      {(pending || pState.error || inProgress.length > 0) && <section>
        <div className="sec-head">
          <h2>Current sites</h2>
          <Link className="link" to="/projects">
            View all
          </Link>
        </div>
        <div className="grid" id="latest">
          {inProgress.map(p => (
            <Card key={p.id} p={p} />
          ))}
          {inProgress.length === 0 && <Placeholder loading={pending} count={2} />}
        </div>
      </section>}
      <section style={{ paddingTop: 0, paddingBottom: 'clamp(52px, 6vw, 88px)' }}>
        <div className="sec-head">
          <h2>News</h2>
          <Link className="link" to="/news">
            View thesis
          </Link>
        </div>
        <div id="news">
          {visibleNews.map(n => {
            const thumbs = (n.gallery || []).slice(1, 3);
            const extra = Math.max(0, (n.gallery?.length || 0) - 3);
            return (
              <Link key={n.id} className="news-spotlight rv" to="/news">
                <div className="news-spot-body">
                  <div className="news-spot-meta">
                    <span className="phil-eyebrow">{n.tag}</span>
                    <span className="news-spot-loc">{n.label || fmtDate(n.date)}</span>
                  </div>
                  <h3>{n.title}</h3>
                  {n.subtitle && <p className="news-spot-sub">{n.subtitle}</p>}
                  {n.text && <p className="news-spot-text">{n.text}</p>}
                  {n.highlights && n.highlights.length > 0 && (
                    <ul className="news-spot-points">
                      {n.highlights.slice(0, 3).map(h => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                  <span className="link news-spot-cta">
                    View full thesis{n.gallery?.length ? ` (${n.gallery.length} plates)` : ''} →
                  </span>
                </div>
                <div className="news-spot-media">
                  <div className="news-spot-hero">
                    <img loading="lazy" src={n.img} alt={n.title} />
                  </div>
                  {thumbs.length > 0 && (
                    <div className="news-spot-thumbs">
                      {thumbs.map((src, i) => (
                        <div key={src} className="news-spot-thumb">
                          <img loading="lazy" src={src} alt={`${n.title} render ${i + 2}`} />
                          {i === thumbs.length - 1 && extra > 0 && <span>+{extra}</span>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
