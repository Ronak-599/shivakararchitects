import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import { matches } from '@/lib/data';
import type { Project } from '@/types';

const GridIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="2" y="2" width="5" height="5" rx="1" />
    <rect x="9" y="2" width="5" height="5" rx="1" />
    <rect x="2" y="9" width="5" height="5" rx="1" />
    <rect x="9" y="9" width="5" height="5" rx="1" />
  </svg>
);

const ListIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M5.5 4h8.5M5.5 8h8.5M5.5 12h8.5" />
    <circle cx="2.5" cy="4" r=".9" fill="currentColor" stroke="none" />
    <circle cx="2.5" cy="8" r=".9" fill="currentColor" stroke="none" />
    <circle cx="2.5" cy="12" r=".9" fill="currentColor" stroke="none" />
  </svg>
);

export default function ProjectsClient({
  projects,
  initialSector,
  initialStatus,
  initialQuery,
}: {
  projects: Project[];
  initialSector: string;
  initialStatus: string;
  initialQuery: string;
}) {
  const navigate = useNavigate();
  const [sector, setSector] = useState(initialSector);
  const [status, setStatus] = useState(initialStatus);
  const [q, setQ] = useState(initialQuery);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sticky, setSticky] = useState({ col: false, open: false });

  const fs = useRef<HTMLDivElement | null>(null);
  const bar = useRef<HTMLDivElement | null>(null);
  const kw = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setSector(initialSector);
  }, [initialSector]);

  useEffect(() => {
    setStatus(initialStatus);
  }, [initialStatus]);

  useEffect(() => {
    setQ(initialQuery);
  }, [initialQuery]);

  const inSector = (p: Project) => sector === 'All' || p.sector === sector;
  const statuses = ['All', ...new Set(projects.map(p => p.status))];
  const count = (s: string) =>
    projects.filter(p => inSector(p) && (s === 'All' || p.status === s)).length;
  const query = q.trim().toLowerCase();
  const results = projects.filter(
    p => inSector(p) && (status === 'All' || p.status === status) && matches(p, query),
  );
  const active = Number(status !== 'All') + Number(sector !== 'All') + Number(Boolean(query));

  useEffect(() => {
    const space = () => {
      if (fs.current && bar.current) {
        fs.current.style.marginBottom = `${bar.current.offsetHeight}px`;
      }
    };
    const sync = () => {
      const col = window.scrollY > 180;
      setSticky(s => ({ col, open: col && s.open }));
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#fs') && !target.closest('#fbtn')) {
        setSticky(s => ({ ...s, open: false }));
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSticky(s => ({ ...s, open: false }));
    };

    space();
    sync();
    document.fonts?.ready.then(() => {
      if (fs.current) space();
    });

    window.addEventListener('resize', space);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('resize', space);
      window.removeEventListener('scroll', sync);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [sector]);

  const clearKeyword = () => {
    setQ('');
    kw.current?.focus();
  };

  const clearSector = () => {
    setSector('All');
    navigate('/projects', { replace: true });
  };

  return (
    <>
      <div className="phead">
        <h1>Architecture</h1>
        <p>
          A selection of our work across apartments, bungalows and mixed-use commercial
          developments.{' '}
          <b id="count">
            {results.length} {results.length === 1 ? 'project' : 'projects'}
          </b>
        </p>
      </div>
      <div
        className={`fsticky${sticky.col ? ' col' : ''}${sticky.open ? ' open' : ''}`}
        id="fs"
        ref={fs}
      >
        <div className="filters" id="filters" ref={bar}>
          <div className="f-left">
            <div className="grp f-status" role="group" aria-label="Filter by status">
              <span className="lab">Status</span>
              <div className="seg-chips">
                {statuses.map(o => (
                  <button
                    key={o}
                    type="button"
                    className={`chip${status === o ? ' on' : ''}`}
                    onClick={() => setStatus(o)}
                  >
                    <span>{o}</span>
                    <small>{count(o)}</small>
                  </button>
                ))}
              </div>
            </div>
            {sector !== 'All' && (
              <button
                type="button"
                className="chip sector-pill on"
                title="Clear sector filter"
                onClick={e => {
                  e.stopPropagation();
                  clearSector();
                }}
              >
                {sector} ×
              </button>
            )}
          </div>
          <div className="f-right">
            <span className="f-count" id="fcount">
              Showing {results.length} of {projects.length}
            </span>
            <div className={`kw${q ? ' has' : ''}`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5L21 21" />
              </svg>
              <input
                ref={kw}
                id="q"
                type="text"
                autoComplete="off"
                placeholder="Filter by keyword"
                aria-label="Filter by keyword"
                value={q}
                onChange={e => setQ(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Escape' && q) {
                    e.stopPropagation();
                    clearKeyword();
                  }
                }}
              />
              <button
                type="button"
                className="kw-x"
                aria-label="Clear keyword"
                onClick={clearKeyword}
              >
                ×
              </button>
            </div>
            <div className="view-seg" role="group" aria-label="View mode">
              <button
                type="button"
                className={`vbtn${view === 'grid' ? ' on' : ''}`}
                onClick={() => setView('grid')}
              >
                <GridIcon />
                <span>Grid</span>
              </button>
              <button
                type="button"
                className={`vbtn${view === 'list' ? ' on' : ''}`}
                onClick={() => setView('list')}
              >
                <ListIcon />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        id="fbtn"
        aria-label="Filters"
        className={sticky.col ? 'show' : ''}
        onClick={() => setSticky(s => ({ ...s, open: !s.open }))}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 5h18M6 12h12M10 19h4" />
        </svg>
        <em className={active ? 'on' : ''}>{active}</em>
      </button>
      <section>
        <div className={`grid ${view === 'list' ? 'list' : ''}`} id="results">
          {results.map(p =>
            view === 'list' ? (
              <Link key={`l${p.id}`} className="card in rv" to={`/projects/${p.id}`}>
                <div className="im">
                  <img loading="lazy" src={p.img} alt={p.name} />
                </div>
                <div className="l-info">
                  <h3>{p.name}</h3>
                  <p>
                    {p.loc} · {p.sector}
                  </p>
                </div>
                <div className="l-meta">
                  <span className={`l-status ${p.status === 'In progress' ? 'prog' : ''}`}>
                    {p.status}
                  </span>
                  <span className="l-year">{p.year}</span>
                </div>
              </Link>
            ) : (
              <Card key={p.id} p={p} />
            ),
          )}
          {!results.length && <div className="empty">No projects match these filters.</div>}
        </div>
      </section>
    </>
  );
}
