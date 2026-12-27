import { useLightbox } from '@/components/Lightbox';
import usePageMeta from '@/lib/usePageMeta';

const PHOTOS: readonly [string, string][] = [
  ['/assets/images/construction/staircase-01.jpg', 'Cast concrete staircase rising through the unfinished stair hall'],
  ['/assets/images/construction/staircase-02.jpg', 'Site visit: checking the lower flight of the staircase'],
  ['/assets/images/construction/staircase-03.jpg', 'Site visit: walking the open concrete treads'],
  ['/assets/images/construction/staircase-04.jpg', 'Site visit: inspecting the upper treads against the beam'],
];

export default function ConstructionPage() {
  usePageMeta(
    'Construction',
    'Site progress and construction photographs from Shivakar Architects.',
    PHOTOS[0][0],
  );
  const openLightbox = useLightbox();
  const list = PHOTOS.map(([src]) => src);

  return (
    <>
      <div className="phead">
        <h1>Construction</h1>
        <p>On site, where drawings become buildings.</p>
      </div>
      <section style={{ paddingTop: 20 }}>
        <div className="site-photos">
          {PHOTOS.map(([src, caption], i) => (
            <figure key={src}>
              <button type="button" aria-label={`Enlarge: ${caption}`} onClick={() => openLightbox(list, i)}>
                <img loading="lazy" src={src} alt={caption} />
              </button>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
