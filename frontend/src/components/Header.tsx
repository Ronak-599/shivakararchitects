import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { IMG } from '@/data/site';
import { matches, sectors } from '@/lib/data';
import { useTheme } from '@/lib/useTheme';
import type { Project } from '@/types';

export const LINKS: readonly [string, string][] = [
  ['/projects', 'Architecture'],
  ['/interiors', 'Interiors'],
  ['/studio', 'Studio'],
  ['/news', 'News'],
  ['/contact', 'Contact'],
];

type MenuEntry = [string, string, string, [string, string][]];

const buildMenu = (projects: Project[]): MenuEntry[] => [
  [
    'Architecture',
    '/projects',
    IMG.a,
    [['All', '/projects'], ...sectors(projects).map(s => [s, `/projects?sector=${encodeURIComponent(s)}`] as [string, string])],
  ],
  [
    'Interiors',
    '/interiors',
    encodeURI('/assets/interior projects/IMG-20260725-WA0012.jpg'),
    [
      ['All interiors', '/interiors'],
      ['Residential', '/interiors#residential'],
      ['Hospitality', '/interiors#hospitality'],
      ['Workspace', '/interiors#workspace'],
      ['Retail', '/interiors#retail'],
    ],
  ],
  [
    'Studio',
    '/studio',
    IMG.c,
    [
      ['Philosophy', '/studio'],
      ['Awards', '/studio#awards'],
      ['Careers', '/studio#careers'],
    ],
  ],
  [
    'People',
    '/studio#people',
    IMG.m,
    [
      ['All', '/studio#people'],
      ['Leadership', '/studio#people'],
      ['Teams', '/studio#people'],
    ],
  ],
  [
    'News',
    '/news',
    IMG.p,
    [
      ['All news', '/news'],
      ['Awards', '/news'],
      ['Exhibitions', '/news'],
    ],
  ],
  [
    'Insights',
    '/news',
    IMG.h,
    [
      ['Publications', '/news'],
      ['Research', '/news'],
    ],
  ],
  [
    'Careers',
    '/studio#careers',
    IMG.o,
    [
      ['Opportunities', '/studio#careers'],
      ['Life at the studio', '/studio'],
    ],
  ],
  [
    'Contact',
    '/contact',
    IMG.d,
    [
      ['Pune', '/contact'],
      ['Rahuri', '/contact'],
    ],
  ],
];

export default function Header({
  projects,
  page,
}: {
  projects: Project[];
  page: string;
}) {
  const pathname = useLocation().pathname;
  const theme = useTheme();
  const MENU = buildMenu(projects);

  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState('');
  const [hover, setHover] = useState(0);
  const [open, setOpen] = useState(true);
  const [scroll, setScroll] = useState({ y: 0, vh: 800, progress: 0 });

  const lastY = useRef(0);
  const navHover = useRef(false);
  const input = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
    setOpen(true);
    lastY.current = window.scrollY;
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menu);
  }, [menu]);

  useEffect(() => {
    document.body.classList.toggle('search-open', search);
    if (search) input.current?.focus();
  }, [search]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - window.innerHeight);
      if (y <= 60) setOpen(true);
      else if (y > lastY.current + 2 && !navHover.current) setOpen(false);
      else if (y < lastY.current - 2) setOpen(true);
      lastY.current = y;
      setScroll({ y, vh: window.innerHeight, progress: (y / max) * 100 });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearch(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Mobile: swipe right opens the menu, swipe left closes it
  useEffect(() => {
    let sx = 0, sy = 0, ok = false;
    const start = (e: TouchEvent) => {
      const t = e.touches[0];
      sx = t.clientX;
      sy = t.clientY;
      const el = e.target as HTMLElement;
      ok = window.innerWidth <= 960 && !el.closest('.hero, input, textarea, [data-no-swipe]');
    };
    const end = (e: TouchEvent) => {
      if (!ok) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = Math.abs(t.clientY - sy);
      if (dy > 60 || Math.abs(dx) < 70 || dy > Math.abs(dx) * 0.6) return;
      if (dx > 0) setMenu(m => (search ? m : true));
      else setMenu(false);
    };
    window.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('touchend', end, { passive: true });
    return () => {
      window.removeEventListener('touchstart', start);
      window.removeEventListener('touchend', end);
    };
  }, [search]);

  const hovering = (on: boolean) => {
    if (window.scrollY <= 60 || menu) {
      if (!on) navHover.current = false;
      return;
    }
    navHover.current = on;
    setOpen(on);
  };

  const solid = page !== 'home' || scroll.y > scroll.vh - 100;
  const current = '/' + (pathname.split('/')[1] || '');
  const mark = theme === 'light' ? '/mark-light.png' : '/mark.png';
  const query = q.toLowerCase().trim();
  const results = query ? projects.filter(p => matches(p, query)) : [];

  return (
    <>
      <div id="prog" style={{ width: `${scroll.progress}%` }} />
      <header
        className={`site has-nav${solid ? ' solid' : ''}${open ? '' : ' collapsed'}`}
        onMouseEnter={() => hovering(true)}
        onMouseLeave={() => hovering(false)}
      >
        <Link
          className="logo brand"
          to="/"
          onClick={() => {
            setMenu(false);
            setOpen(true);
            // Already home: the route doesn't change, so scroll up ourselves
            if (pathname === '/') window.scrollTo({ top: 0 });
          }}
        >
          <img src={mark} alt="Shivakar Architects" />
          <span>
            <b>Shivakar</b>
            <small>Architects</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Main">
          {LINKS.map(([h, t], i) => (
            <Link
              key={h}
              to={h}
              className={current === h ? 'on' : ''}
              style={
                {
                  '--n': LINKS.length - 1 - i,
                  '--tx': `${60 + (LINKS.length - 1 - i) * 40}px`,
                } as CSSProperties
              }
            >
              {t}
            </Link>
          ))}
        </nav>
        <div className="icons">
          <button
            type="button"
            id="sbtn"
            aria-label="Search"
            onClick={() => setSearch(true)}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8.5" cy="8.5" r="6" />
              <path d="M13 13l6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="burger"
            id="bbtn"
            aria-label="Menu"
            onClick={() => setMenu(m => !m)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </header>

      <div
        className={`overlay${menu ? ' open' : ''}`}
        id="menu"
        onClick={e => {
          if ((e.target as HTMLElement).closest('a')) setMenu(false);
        }}
      >
        <div className="mimg">
          {MENU.map((x, i) => (
            <img key={x[0]} src={x[2]} alt="" className={i === hover ? 'on' : ''} />
          ))}
        </div>
        <div className="mpanel">
          <button
            type="button"
            className="msearch"
            id="msearch"
            aria-label="Search"
            onClick={() => {
              setMenu(false);
              setTimeout(() => setSearch(true), 250);
            }}
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="9.5" cy="9.5" r="6.5" />
              <path d="M14.5 14.5l6 6" />
            </svg>
          </button>
          <div className="mcols">
            <div className="mi">
              <span className="lab">Menu</span>
              {MENU.map((x, i) => (
                <Link
                  key={x[0]}
                  to={x[1]}
                  className={i === hover ? 'on' : ''}
                  style={{ '--d': `${i * 0.05 + 0.15}s` } as CSSProperties}
                  onMouseOver={() => setHover(i)}
                >
                  {x[0]}
                </Link>
              ))}
            </div>
            <div className="ms">
              <span className="lab" id="mslab">
                {MENU[hover][0]}
              </span>
              <div id="msub">
                {MENU[hover][3].map(([t, h]) => (
                  <Link key={t} to={h}>
                    ↗ {t}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="mfoot">
            <div className="soc">
              {['Ig', 'in', 'Yt', 'Pi', 'X'].map(s => (
                <a key={s} href="#" aria-label={s}>
                  {s}
                </a>
              ))}
            </div>
            <div className="mlinks">
              <Link to="/contact">Subscribe to Shivakar Architects</Link>
              <a href="#" style={{ color: 'var(--mute)' }}>
                Legal and policies
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={`overlay${search ? ' open' : ''}`} id="search">
        <button
          type="button"
          className="close"
          id="sclose"
          aria-label="Close search"
          onClick={() => setSearch(false)}
        >
          ×
        </button>
        <input
          ref={input}
          placeholder="Search projects…"
          autoComplete="off"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <div className="res">
          {results.map(p => (
            <Link key={p.id} to={`/projects/${p.id}`} onClick={() => setSearch(false)}>
              <img src={p.img} alt={p.name} />
              <div>
                {p.name}
                <br />
                <span>
                  {p.loc} · {p.sector}
                </span>
              </div>
            </Link>
          ))}
          {query && !results.length && <span>No results</span>}
        </div>
      </div>

      <button
        type="button"
        id="top"
        aria-label="Back to top"
        className={scroll.y > 800 ? 'show' : ''}
        onClick={() => window.scrollTo({ top: 0 })}
      >
        ↑
      </button>
    </>
  );
}
