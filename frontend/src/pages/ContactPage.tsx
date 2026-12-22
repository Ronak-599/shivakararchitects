import ContactForm from '@/components/ContactForm';
import usePageMeta from '@/lib/usePageMeta';

export default function ContactPage() {
  usePageMeta(
    'Contact',
    'Get in touch with Shivakar Architects in Pune, Mumbai or Dubai to discuss a new architectural or interior project.',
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
              <h3>Pune (HQ)</h3>
              <p>
                12 Studio Lane, Koregaon Park
                <br />
                Pune 411001, India
                <br />
                +91 20 0000 0000
              </p>
            </div>
            <div>
              <h3>Mumbai</h3>
              <p>
                8th Floor, Bandra Kurla Complex
                <br />
                Mumbai 400051, India
              </p>
            </div>
            <div>
              <h3>Dubai</h3>
              <p>
                Office 504, Business Bay
                <br />
                Dubai, UAE
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
