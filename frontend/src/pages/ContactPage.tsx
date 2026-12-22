import ContactForm from '@/components/ContactForm';
import usePageMeta from '@/lib/usePageMeta';

export default function ContactPage() {
  usePageMeta(
    'Contact',
    'Get in touch with Shivakar Architects in Rahuri or Pune to discuss a new architectural or interior project.',
  );
  return (
    <>
      <div className="phead">
        <h1>Contact</h1>
        <p>Tell us about your project or ask about opportunities at the studio.</p>
      </div>
      <section>
        <div className="two" style={{ alignItems: 'start' }}>
          <ContactForm />
          <div className="offices" style={{ gridTemplateColumns: '1fr' }}>
            <div>
              <h3>Pune Office</h3>
              <p>
                Laxmi Emerald, B-803, Lane No. 13,
                <br />
                Lohegaon, Pune, Maharashtra 411047
              </p>
            </div>
            <div>
              <h3>Rahuri Office</h3>
              <p>
                Shop No. 7, Guldagad Complex,
                <br />
                Pragati Vidyalay Road, Rahuri,
                <br />
                Tal. Rahuri, Dist. Ahmednagar (M.S.)
                <br />
                Pin - 413705
              </p>
            </div>
            <div>
              <h3>Phone</h3>
              <p>
                <a href="tel:+919403988146">+91 94039 88146</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
