import usePageMeta from '@/lib/usePageMeta';
import { Link } from 'react-router-dom';

export default function StudioPage() {
  usePageMeta(
    'Studio',
    'About Shivakar Architects, led by Ar. Prajwal Sanjay Pawar (M.Arch, Boston Architectural College) — philosophy, founder, milestones and careers.',
  );
  return (
    <>
      <div className="phead shead">
        <svg className="shead-ring" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="190" pathLength="1" />
          <path d="M60 290L300 105v185H220" pathLength="1" />
        </svg>
        <div className="shead-title">
          <span className="phil-eyebrow">About the practice</span>
          <h1>Studio</h1>
        </div>
        <div className="shead-text">
          <p>
            Shivakar Architects is led by{' '}
            <span style={{ whiteSpace: 'nowrap' }}>Ar. Prajwal Sanjay Pawar</span>, a
            highly experienced architect who personally guides every project from first
            idea to completion.
          </p>
          <nav aria-label="On this page">
            <Link to="#philosophy">Philosophy</Link>
            <Link to="#people">Founder</Link>
            <Link to="#awards">Awards</Link>
            <Link to="#careers">Careers</Link>
          </nav>
        </div>
      </div>
      <section className="phil" id="philosophy">
        <figure className="rv">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=75"
            alt="Architect drawing a building elevation by hand"
          />
        </figure>
        <div className="phil-text">
          <div className="rv">
            <span className="phil-eyebrow">Philosophy</span>
            <h2>
              Designing with Purpose. <em>Creating with Vision.</em>
            </h2>
          </div>
          <p className="lead rv">
            We believe architecture is more than the creation of buildings; it is the art
            of shaping spaces that connect people, inspire experiences, and enrich everyday
            life.
          </p>
          <p className="rv">
            Our philosophy is rooted in understanding the relationship between space,
            nature, materials, and human needs. Every project begins with a vision and
            evolves through thoughtful planning, creative exploration, and attention to
            detail.
          </p>
          <p className="rv">
            We strive to create architecture that balances aesthetics with functionality,
            embraces its surroundings, and stands as a reflection of timeless design. From
            the smallest detail to the larger vision, every decision is guided by purpose,
            precision, and a commitment to excellence.
          </p>
          <ul className="rv" aria-label="What shapes our work">
            <li>Space</li>
            <li>Nature</li>
            <li>Materials</li>
            <li>Human needs</li>
          </ul>
          <p className="rv" style={{ marginTop: '24px' }}>
            — Ar. Prajwal Sanjay Pawar, Founder
          </p>
        </div>
      </section>
      <section id="people" style={{ paddingTop: '0' }}>
        <div className="sec-head">
          <h2>Founder</h2>
        </div>
        <div className="founder rv">
          <img
            className="photo"
            src="/assets/images/founder-prajwal-pawar.jpg"
            alt="Ar. Prajwal Sanjay Pawar, Founder and Principal Architect"
          />
          <div>
            <h3>Ar. Prajwal Sanjay Pawar</h3>
            <p className="role">Founder &amp; Principal Architect</p>
            <p>
              Ar. Prajwal Sanjay Pawar is the founder of Shivakar Architects and holds a
              Master of Architecture (M.Arch) from Boston Architectural College.
            </p>
            <p>
              Prajwal submitted a thesis in Boston, which was selected for implementation
              by the Boston government.{' '}
              <Link className="link" to="/news">
                See the thesis
              </Link>
            </p>
            <p>
              At the studio, Prajwal brings architecture, interiors, engineering and
              construction together, designing timeless spaces where elegance meets
              functionality.
            </p>
            <dl>
              <div>
                <dt>Education</dt>
                <dd>
                  M.Arch, Boston Architectural College
                  <br />
                  Thesis submitted in Boston, selected for implementation by the Boston
                  government
                </dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>Founder &amp; Principal Architect</dd>
              </div>
              <div>
                <dt>Practice</dt>
                <dd>Architecture · Interiors · Engineering · Construction</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section id="awards" style={{ paddingTop: '0' }}>
        <div className="sec-head">
          <h2>Milestones</h2>
        </div>
        <ul className="awards">
          <li>
            <span>Raigad Residency — Twin G+5 Residential Towers</span>
            <span>2025</span>
          </li>
          <li>
            <span>Shelke Villa — Portico &amp; Courtyard Residence, Rahuri</span>
            <span>2025</span>
          </li>
          <li>
            <span>Gade Complex — Commercial &amp; Residential Landmark, Rahuri</span>
            <span>2024</span>
          </li>
          <li>
            <span>Dr. Harade &amp; Nalakar Shopping Complex, Rahuri</span>
            <span>2025</span>
          </li>
          <li>
            <span>Pawar Brothers Residence — Baragaon Nandur</span>
            <span>2023</span>
          </li>
        </ul>
      </section>
      <section className="soft" id="careers">
        <div className="sec-head">
          <h2>Careers</h2>
        </div>
        <p style={{ maxWidth: '620px', marginBottom: '24px' }}>
          We are always looking for talented architects, interior designers, landscape
          architects and visualisers. Send your portfolio to
          careers@malharpawararchitects.com.
        </p>
        <Link className="link" to="/contact">
          Get in touch
        </Link>
      </section>
    </>
  );
}
