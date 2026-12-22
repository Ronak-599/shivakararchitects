import { Link } from 'react-router-dom';
import usePageMeta from '@/lib/usePageMeta';

export default function NotFoundPage() {
  usePageMeta('Not Found');
  return (
    <section className="phead">
      <h1>Not Found</h1>
      <p>The page or project you requested could not be found.</p>
      <div style={{ marginTop: 28 }}>
        <Link className="link" to="/">
          Return home →
        </Link>
      </div>
    </section>
  );
}
