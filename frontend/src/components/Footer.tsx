import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LINKS } from './Header';
import { postJson, sectors } from '@/lib/data';
import type { Project } from '@/types';

// Engineering and construction have no page of their own yet; both open the Studio page
const SERVICES: readonly [string, string, string][] = [
  ['Architecture', '/projects', 'M4 20L20 4v16zM11 17h6v-6z'],
  ['Interiors', '/interiors', 'M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4M3 11h3v4h12v-4h3v7H3zM6 18v2M18 18v2'],
  ['Engineering', '/studio', 'M4 15a8 8 0 0116 0zM2 15h20M10 7V4h4v3M8 19h8'],
  ['Construction', '/studio', 'M3 20h18M5 20v-9h4v9M10 20V4h4v16M15 20V9h4v11'],
];

function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await postJson('/api/subscribe', { email });
      setStatus('ok');
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Could not subscribe.');
    }
  };

  if (status === 'ok') return <form className="nl">Thank you for subscribing.</form>;

  return (
    <>
      <form className="nl" onSubmit={submit}>
        <input
          type="email"
          required
          placeholder="Newsletter — your email"
          aria-label="Newsletter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button type="submit" aria-label="Subscribe">
          →
        </button>
      </form>
      {status && <p role="alert">{status}</p>}
    </>
  );
}

export default function Footer({ projects }: { projects: Project[] }) {
  const { pathname } = useLocation();

  return (
    <footer>
      <div className="services">
        {SERVICES.map(([name, to, d]) => (
          <Link
            key={name}
            to={to}
            onClick={() => {
              if (pathname === to) window.scrollTo({ top: 0 });
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
              <path d={d} />
            </svg>
            <span>{name}</span>
          </Link>
        ))}
      </div>
      <div className="cols">
        <div>
          <div className="logo brand">
            <img src="/mark.png" alt="Shivakar Architects" />
            <span>
              <b>Shivakar</b>
              <small>Architects</small>
            </span>
          </div>
          <p>Designing places of light, material and meaning since 2026.</p>
          <Newsletter />
        </div>
        <div>
          <h4>Explore</h4>
          {LINKS.map(([h, t]) => (
            <Link key={h} to={h}>
              {t}
            </Link>
          ))}
        </div>
        {sectors(projects).length > 0 && (
          <div>
            <h4>Sectors</h4>
            {sectors(projects)
              .slice(0, 5)
              .map(s => (
                <Link key={s} to={`/projects?sector=${encodeURIComponent(s)}`}>
                  {s}
                </Link>
              ))}
          </div>
        )}
        <div>
          <h4>Follow</h4>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">Facebook</a>
          <a href="#">YouTube</a>
        </div>
      </div>
      <div className="base">
        <span>© {new Date().getFullYear()} Shivakar Architects. All rights reserved.</span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  );
}
