import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '@/types';

const DURATION = 7000;

function Ring({ active }: { active: boolean }) {
  const ref = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    if (!active || !ref.current) return;
    const f = ref.current;
    f.getBoundingClientRect();
    f.style.transition = `stroke-dashoffset ${DURATION}ms linear`;
    f.style.strokeDashoffset = '0';
  }, [active]);

  return <circle ref={ref} className="fl" cx="11" cy="11" r="8" style={{ strokeDashoffset: 50.3 }} />;
}

export default function Hero({ slides }: { slides: Project[] }) {
  const [cur, setCur] = useState(0);
  const [caption, setCaption] = useState({ i: 0, visible: true });
  const [side, setSide] = useState('');
  const touch = useRef(0);

  const go = (n: number) => setCur((n + slides.length) % slides.length);

  useEffect(() => {
    const next = setTimeout(() => go(cur + 1), DURATION);
    setCaption(c => ({ ...c, visible: false }));
    const show = setTimeout(() => setCaption({ i: cur, visible: true }), 400);
    return () => {
      clearTimeout(next);
      clearTimeout(show);
    };
  }, [cur, slides.length]);

  const p = slides[caption.i] || slides[0];
  const left = (e: { clientX: number }) =>
    typeof window !== 'undefined' && e.clientX < window.innerWidth / 2;

  return (
    <div
      className={`hero ${side}`}
      id="hero"
      onMouseMove={e => setSide(left(e) ? 'cur-l' : 'cur-r')}
      onMouseLeave={() => setSide('')}
      onClick={e => {
        if (!(e.target as HTMLElement).closest('a,button')) go(cur + (left(e) ? -1 : 1));
      }}
      onTouchStart={e => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={e => {
        const d = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`slide${i === cur ? ' on' : ''}`}
          style={{ '--bgimg': `url("${s.img}")` } as CSSProperties}
        >
          <img src={s.img} alt={s.name} />
        </div>
      ))}
      <div className="cap" style={{ opacity: caption.visible ? 1 : 0, transition: 'opacity .8s' }}>
        <span className="eyebrow" style={{ color: '#ddd' }}>
          {p.sector} — {p.loc}
        </span>
        <h2>{p.name}</h2>
        <Link className="more" to={`/projects/${p.id}`}>
          Discover the project →
        </Link>
      </div>
      <div className="dots">
        {slides.map((s, i) => (
          <button
            type="button"
            key={i === cur ? `${s.id}-on` : s.id}
            className={i === cur ? 'on' : ''}
            aria-label={s.name}
            onClick={() => go(i)}
          >
            <b />
            <svg viewBox="0 0 22 22">
              <circle className="tr" cx="11" cy="11" r="8" />
              <Ring active={i === cur} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
