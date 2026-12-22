import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

const photo = (f: string) => encodeURI('/assets/interior projects/' + f);

const ImgPage = ({
  file,
  tag,
  title,
  sub,
}: {
  file: string;
  tag: string;
  title: string;
  sub: string;
}) => (
  <div className="pg img">
    <div className="ph">
      <img src={photo(file)} alt={title} />
    </div>
    <small>{tag}</small>
    <h4>{title}</h4>
    <p>{sub}</p>
  </div>
);

const TxtPage = ({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: ReactNode;
}) => (
  <div className="pg txt">
    <small>{n}</small>
    <h4>{title}</h4>
    {children}
    <span className="pn">{n}</span>
  </div>
);

const LEAVES: [ReactNode, ReactNode][] = [
  [
    <div key="f0" className="face front cover">
      <div className="gold-frame">
        <small>A selection of</small>
        <h3>Interiors</h3>
        <i />
        <span>Shivakar Architects</span>
      </div>
    </div>,
    <div key="b0" className="face back">
      <div className="pg txt">
        <small>Contents</small>
        <h4>Inside</h4>
        <ol className="toc">
          <li>Living rooms</li>
          <li>Kitchens</li>
          <li>Selected interior</li>
        </ol>
      </div>
    </div>,
  ],
  [
    <div key="f1" className="face front">
      <TxtPage n="01" title="Foreword">
        <p>
          Interiors are designed in the same studio, and at the same time, as the
          building around them.
        </p>
      </TxtPage>
    </div>,
    <div key="b1" className="face back">
      <ImgPage
        file="IMG-20260628-WA0025(3).jpg"
        tag="Living"
        title="Warm Minimal Bedroom"
        sub="Cove light, ash wood, linen drapes"
      />
    </div>,
  ],
  [
    <div key="f2" className="face front">
      <TxtPage n="03" title="Materials">
        <p>
          Travertine, walnut, brushed brass, lime plaster and linen — honest, tactile
          and made to age well.
        </p>
      </TxtPage>
    </div>,
    <div key="b2" className="face back">
      <ImgPage
        file="IMG-20261105-WA0012.jpg"
        tag="Kitchen"
        title="Modular Joinery Kitchen"
        sub="Acrylic shutters, soft-close drawers, stone"
      />
    </div>,
  ],
  [
    <div key="f3" className="face front">
      <TxtPage n="05" title="Light">
        <p>
          Every room begins with the path of the sun — then we choose what to place
          in it.
        </p>
      </TxtPage>
    </div>,
    <div key="b3" className="face back">
      <ImgPage
        file="IMG-20260725-WA0012.jpg"
        tag="Selected interior"
        title="Double-Height Living Lounge"
        sub="Fluted timber, charcoal marble, cove light"
      />
    </div>,
  ],
];

// the opening book at the top of the Interiors page
export default function Book() {
  const host = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(0); // 1-4 = pages turned, 5 = finished

  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = [];
    const play = () => {
      timers.forEach(clearTimeout);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setStep(5);
        return;
      }
      setStep(0);
      timers = [400, 1500, 2200, 2900, 4000].map((ms, i) =>
        setTimeout(() => setStep(i + 1), ms),
      );
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    if (host.current) io.observe(host.current);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section className="book-hero" id="book-hero" ref={host}>
      <div className="bk-scene">
        <div className={`bk${step ? ' open' : ''}${step === 5 ? ' done' : ''}`}>
          <div className="bk-base-l" />
          <div className="bk-base-r">
            <div className="pg quote">
              <small>Our belief</small>
              <blockquote>
                “A room should hold light, silence and you — and never ask for more.”
              </blockquote>
              <cite>— Shivakar Architects</cite>
              <Link to="/interiors#all-interiors" className="bk-all">
                View all interiors →
              </Link>
              <span className="pn">08</span>
            </div>
          </div>
          {LEAVES.map(([front, back], i) => (
            <div
              key={i}
              className={`leaf${step > i ? ' flip' : ''}`}
              style={
                {
                  '--zu': `${(LEAVES.length - i) * 2}px`,
                  '--zf': `${(i + 1) * 2}px`,
                } as React.CSSProperties
              }
            >
              {front}
              {back}
            </div>
          ))}
        </div>
      </div>
      <div className="bh-title">
        <small>Interiors</small>
        <h1>Rooms designed from the inside out</h1>
      </div>
      <div className="bh-hint">Scroll ↓</div>
    </section>
  );
}
