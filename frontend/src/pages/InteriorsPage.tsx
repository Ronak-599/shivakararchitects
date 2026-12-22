import usePageMeta from '@/lib/usePageMeta';
import { Link } from 'react-router-dom';
import Book from '@/components/Book';

export default function InteriorsPage() {
  usePageMeta(
    'Interiors',
    'Turnkey interior architecture, residential living spaces, hospitality, workspaces, kitchens and bespoke lighting by Shivakar Architects.',
  );
  return (
    <>
      <Book />
      <section>
        <div className="two">
          <div className="im rv">
            <img
              src="/assets/interior%20projects/IMG-20260725-WA0012.jpg"
              alt="Living room interior"
            />
          </div>
          <div className="rv">
            <span className="eyebrow">Philosophy</span>
            <h2 style={{ fontSize: 'clamp(28px,3.5vw,48px)', margin: '12px 0 20px' }}>
              An interior should feel inevitable.
            </h2>
            <p style={{ marginBottom: '16px' }}>
              We design interiors in the same studio, and at the same time, as the
              building. Walls, windows, joinery and furniture are drawn as one idea, so
              rooms feel calm, generous and made for the people who use them.
            </p>
            <p>
              Natural light, tactile materials and carefully measured proportions come
              first — decoration only ever follows.
            </p>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: '0' }}>
        <div className="sec-head">
          <h2>What we design</h2>
          <Link className="link" to="/contact">
            Start a project
          </Link>
        </div>
        <div className="grid">
          <div className="card rv" id="residential">
            <div className="im">
              <img
                loading="lazy"
                src="/assets/interior%20projects/IMG-20260628-WA0025(3).jpg"
                alt="Residential"
              />
            </div>
            <div>
              <h3>Residential</h3>
              <p>Villas, apartments and farmhouses — complete turnkey interiors.</p>
            </div>
          </div>
          <div className="card rv" id="hospitality">
            <div className="im">
              <img
                loading="lazy"
                src="/assets/interior%20projects/IMG-20260725-WA0012.jpg"
                alt="Hospitality"
              />
            </div>
            <div>
              <h3>Hospitality</h3>
              <p>Boutique hotels, restaurants and cafés with a strong sense of place.</p>
            </div>
          </div>
          <div className="card rv" id="workspace">
            <div className="im">
              <img
                loading="lazy"
                src="/assets/interior%20projects/study-desk-01.jpg"
                alt="Workspace"
              />
            </div>
            <div>
              <h3>Workspace</h3>
              <p>Offices and studios that support focus, collaboration and wellbeing.</p>
            </div>
          </div>
          <div className="card rv" id="retail">
            <div className="im">
              <img
                loading="lazy"
                src="/assets/interior%20projects/wardrobe-vanity-03.jpg"
                alt="Retail & showrooms"
              />
            </div>
            <div>
              <h3>Retail &amp; showrooms</h3>
              <p>Brand environments that turn visitors into regulars.</p>
            </div>
          </div>
          <div className="card rv" id="kitchens">
            <div className="im">
              <img
                loading="lazy"
                src="/assets/interior%20projects/IMG-20261105-WA0012.jpg"
                alt="Kitchens & wardrobes"
              />
            </div>
            <div>
              <h3>Kitchens &amp; wardrobes</h3>
              <p>Bespoke joinery, planned down to the last drawer.</p>
            </div>
          </div>
          <div className="card rv" id="lighting">
            <div className="im">
              <img
                loading="lazy"
                src="/assets/interior%20projects/IMG-20260628-WA0030(1).jpg"
                alt="Lighting & styling"
              />
            </div>
            <div>
              <h3>Lighting &amp; styling</h3>
              <p>Layered lighting plans, art and soft furnishing to finish each room.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="how">
        <div className="sec-head">
          <h2>How we work</h2>
          <p className="how-sub">
            Four stages, one team — from first conversation to the day you move in.
          </p>
        </div>
        <div className="isteps">
          <div className="istep" style={{ '--i': '0' } as React.CSSProperties}>
            <i className="dot" />
            <b className="big">01</b>
            <svg
              className="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span>Step 01</span>
            <h3>Brief &amp; mood</h3>
            <p>
              We learn how you live and gather references, materials and light studies into
              a single mood board.
            </p>
          </div>
          <div className="istep" style={{ '--i': '1' } as React.CSSProperties}>
            <i className="dot" />
            <b className="big">02</b>
            <svg
              className="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 3h18v18H3zM3 12h9M12 3v9M16 21v-6h5" />
            </svg>
            <span>Step 02</span>
            <h3>Space planning</h3>
            <p>
              Furniture layouts, circulation and joinery are resolved together with the
              architecture.
            </p>
          </div>
          <div className="istep" style={{ '--i': '2' } as React.CSSProperties}>
            <i className="dot" />
            <b className="big">03</b>
            <svg
              className="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />
            </svg>
            <span>Step 03</span>
            <h3>Detail design</h3>
            <p>
              Custom millwork, lighting plans, material schedules and 3D visuals — every
              surface specified.
            </p>
          </div>
          <div className="istep" style={{ '--i': '3' } as React.CSSProperties}>
            <i className="dot" />
            <b className="big">04</b>
            <svg
              className="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />
            </svg>
            <span>Step 04</span>
            <h3>Install &amp; style</h3>
            <p>
              We oversee procurement and site works, then style the finished rooms so you
              can simply move in.
            </p>
          </div>
        </div>
      </section>
      <section id="all-interiors" style={{ paddingTop: '0' }}>
        <div className="sec-head">
          <h2>All interior designs</h2>
        </div>
        <div className="igal">
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/IMG-20260628-WA0025(3).jpg" alt="Warm minimal bedroom interior" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/IMG-20260628-WA0030(1).jpg" alt="Living room media wall with fluted panels" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/IMG-20260725-WA0012.jpg" alt="Double-height living lounge interior" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/IMG-20261024-WA0011%20(1).jpg" alt="Marble media wall and living space" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/IMG-20261105-WA0012.jpg" alt="Modular acrylic kitchen cabinetry" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/study-desk-01.jpg" alt="Fluted timber study and workspace desk" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/master-suite-02.jpg" alt="Master bedroom suite with integrated study desk" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/wardrobe-vanity-03.jpg" alt="Glass-fronted wardrobe and backlit vanity dressing room" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/ring-chandelier-bedroom-04.jpg" alt="Bedroom suite with circular chandelier and cove ceiling" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/stone-bath-05.jpg" alt="Stone-clad bathroom with rain shower and backlit mirror" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/sage-bedroom-06.jpg" alt="Warm bedroom suite with recessed cove lighting" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/living-lounge-07.jpg" alt="Contemporary living lounge with brass coffee table" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/walkin-shower-08.jpg" alt="Walk-in glass shower and backlit wall niches" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/reading-lounge-09.jpg" alt="Reading lounge corner and open bedroom suite" />
          </div>
          <div className="rv">
            <img loading="lazy" src="/assets/interior%20projects/office-alcove-10.jpg" alt="Timber-slatted home office alcove" />
          </div>
        </div>
      </section>
      <section className="soft" style={{ textAlign: 'center' }}>
        <span className="eyebrow">Start a project</span>
        <h2 style={{ fontSize: 'clamp(28px,3.5vw,48px)', margin: '12px auto 24px', maxWidth: '720px' }}>
          Let&apos;s design a space you will love coming home to.
        </h2>
        <Link className="link" to="/contact">
          Get in touch
        </Link>
      </section>
    </>
  );
}
