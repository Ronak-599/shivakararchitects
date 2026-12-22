import { Link } from 'react-router-dom';
import type { Project } from '@/types';

export default function Card({ p }: { p: Project }) {
  return (
    <Link className="card rv" to={`/projects/${p.id}`}>
      <div className="im">
        <img loading="lazy" src={p.img} alt={p.name} />
      </div>
      <div>
        <h3>{p.name}</h3>
        <p>
          {p.loc} · {p.year}
        </p>
      </div>
      <span className="tag">{p.sector}</span>
    </Link>
  );
}
