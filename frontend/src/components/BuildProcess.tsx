import { useEffect } from 'react';
import { mountBuild } from '@/lib/build';

const STAGES: readonly [string, string, string][] = [
  ['01', 'You Dream It', 'You share your wishlist, budget, and inspiration.'],
  ['02', 'We Shape It', 'We explore layouts, light, and spatial flow together.'],
  ['03', 'We Plan It', 'Detailed architectural blueprints and material selection.'],
  ['04', 'We Build It', 'Brick by brick execution with strict quality oversight.'],
  ['05', 'You Live It', 'Move-in ready perfection tailored to your life.'],
];

export default function BuildProcess() {
  useEffect(() => mountBuild(), []);

  return (
    <section className="build" id="build">
      <div className="b-wrap">
        <div className="b-left">
          <div className="b-eyebrow">
            <i />
            Our process
          </div>
          <h2>Your Dream, Our Plan</h2>
          <p className="b-sub">Scroll through the stages. The line fills as you go.</p>
          <div className="b-card">
            <svg id="bsvg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
              <defs>
                <filter id="sh" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="10" stdDeviation="9" floodOpacity=".28" />
                </filter>
              </defs>
              <g id="bscene" />
            </svg>
            <img id="bLogo" src="/mark.png" alt="Shivakar Architects logo" />
            <div className="b-num">
              <b id="bNum">01</b>
              <span>/05</span>
            </div>
            <div className="b-cap" id="bCap" />
          </div>
        </div>
        <ol className="b-steps" id="bSteps">
          {STAGES.map(([n, name, text]) => (
            <li key={n} data-n={n} data-name={name}>
              <span className="lab">STAGE {n}</span>
              <h3>{name}</h3>
              <p className="d">{text}</p>
              {n === '05' && (
                <div className="q">
                  <p>“We shape our buildings; thereafter they shape us.”</p>
                  <cite>— Winston Churchill</cite>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
