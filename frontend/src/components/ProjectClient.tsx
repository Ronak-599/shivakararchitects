import { Fragment, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import { useLightbox } from './Lightbox';
import { SITE_URL } from '@/data/site';
import { dgRender } from '@/lib/diagrams';
import { massing } from '@/lib/massing';
import type { Project, ProjectBlock } from '@/types';

function Fig({
  src,
  caption,
  name,
}: {
  src: string;
  caption?: string;
  name: string;
}) {
  return (
    <figure className="rv">
      <img loading="lazy" src={src} alt={caption || name} style={{ cursor: 'zoom-in' }} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Block({ b, name }: { b: ProjectBlock; name: string }) {
  if (b.type === 'text') {
    return (
      <section className="pb pb-text">
        <div className="rv">
          {b.title && <h2>{b.title}</h2>}
          {b.text.map(t => (
            <p key={t}>{t}</p>
          ))}
        </div>
        {b.img && <Fig src={b.img} caption={b.caption} name={name} />}
      </section>
    );
  }
  if (b.type === 'wide') {
    return (
      <section className="pb pb-wide">
        <Fig src={b.img} caption={b.caption} name={name} />
      </section>
    );
  }
  if (b.type === 'pair' || b.type === 'triple') {
    return (
      <section className={`pb pb-${b.type}`}>
        {b.imgs.map(([src, caption]) => (
          <Fig key={src} src={src} caption={caption} name={name} />
        ))}
      </section>
    );
  }
  return null;
}

export default function ProjectClient({
  p,
  next,
  related,
}: {
  p: Project;
  next: Project;
  related: Project[];
}) {
  const openLightbox = useLightbox();
  const root = useRef<HTMLDivElement | null>(null);
  const [shareUrl, setShareUrl] = useState(`${SITE_URL}/projects/${p.id}`);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, [p.id]);

  const zoom = (e: MouseEvent<HTMLDivElement>) => {
    const img = (e.target as HTMLElement).closest<HTMLImageElement>('.pb img');
    if (!img || !root.current) return;
    const all = Array.from(root.current.querySelectorAll<HTMLImageElement>('.pb img'));
    openLightbox(
      all.map(x => x.src),
      all.indexOf(img),
    );
  };

  const meta = [
    ['Client', p.client],
    ['Services', (p.services || []).join(', ')],
    ['Location', p.loc],
    ['Size', p.area],
    ['Status', p.status + (p.status === 'Completed' ? ` ${p.year}` : '')],
  ].filter((m): m is [string, string] => Boolean(m[1]));

  const url = encodeURIComponent(shareUrl);
  const shares: [string, string][] = [
    ['X', 'https://twitter.com/intent/tweet?url='],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u='],
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url='],
  ];

  const diagramHtml = dgRender(p.id) || massing(p.id);

  return (
    <div id="project" key={p.id} ref={root} onClick={zoom}>
      <div className="p-hero">
        <img src={p.img} alt={p.name} />
        <div className="p-title">
          <h1>{p.name}</h1>
          <p>{p.loc}</p>
        </div>
      </div>
      <section className="p-intro">
        <dl className="meta rv">
          {meta.map(([a, b]) => (
            <div key={a}>
              <dt>{a}</dt>
              <dd>{b}</dd>
            </div>
          ))}
        </dl>
        <div className="p-body">
          <div className="rv p-side">
            <span className="eyebrow">{p.sector}</span>
            <h2>About the project</h2>
          </div>
          <div className="rv p-copy">
            <p className="p-lead">{p.summary}</p>
            {(p.overview || (p.text ? [p.text] : [])).map(t => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </section>
      <section
        className="pb pb-diagram rv"
        dangerouslySetInnerHTML={{ __html: diagramHtml }}
      />
      {(p.blocks || []).map((b, i) => (
        <Block key={i} b={b} name={p.name} />
      ))}
      {p.plans && p.plans.length > 0 && (
        <section className="pb pb-plans">
          <div className="sec-head rv">
            <h2>3D Drawings</h2>
            <span className="eyebrow">
              {p.plans.length} {p.plans.length === 1 ? 'drawing' : 'drawings'}
            </span>
          </div>
          <div className="plans-grid">
            {p.plans.map(pl => (
              <figure key={pl.img} className="plan-card rv">
                <div className="plan-frame">
                  <img
                    loading="lazy"
                    src={pl.img}
                    alt={pl.title}
                    style={{ cursor: 'zoom-in' }}
                  />
                </div>
                <figcaption>
                  {pl.type && <span className="eyebrow">{pl.type}</span>}
                  <h3>{pl.title}</h3>
                  {pl.caption && <p>{pl.caption}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      {(p.credits || p.press) && (
        <section className="p-foot">
          {p.credits && (
            <p className="rv credits">
              {Object.entries(p.credits).map(([a, b]) => (
                <Fragment key={a}>
                  <span>{a}</span> {b} &nbsp;{' '}
                </Fragment>
              ))}
            </p>
          )}
          {p.press && (
            <>
              <h2 className="rv">Press and Awards</h2>
              {p.press.map(x => (
                <a key={x.title} className="rv press" href={x.url || '#'}>
                  {x.title} — <em>{x.year}</em>
                </a>
              ))}
            </>
          )}
        </section>
      )}
      <section className="p-share">
        <span>Share</span>
        {shares.map(([n, u]) => (
          <a key={n} target="_blank" rel="noopener noreferrer" href={u + url}>
            {n}
          </a>
        ))}
        <a href={`mailto:?subject=${encodeURIComponent(p.name)}&body=${url}`}>
          Email
        </a>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <h2>Related projects</h2>
          <Link className="link" to={`/projects?sector=${encodeURIComponent(p.sector)}`}>
            More in {p.sector}
          </Link>
        </div>
        <div className="grid">
          {related.map(x => (
            <Card key={x.id} p={x} />
          ))}
        </div>
      </section>
      <Link className="next" to={`/projects/${next.id}`}>
        <img src={next.img} alt={next.name} />
        <div>
          <span className="eyebrow" style={{ color: '#ddd' }}>
            Next project
          </span>
          <h2>{next.name} →</h2>
        </div>
      </Link>
    </div>
  );
}
