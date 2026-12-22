import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProjectClient from '@/components/ProjectClient';
import { SITE_URL } from '@/data/site';
import { useProjects } from '@/context/ProjectsContext';
import usePageMeta from '@/lib/usePageMeta';
import NotFoundPage from './NotFoundPage';

export default function ProjectPage() {
  const { id = '' } = useParams();
  const { data: projects, loading } = useProjects();
  const idx = projects ? projects.findIndex(x => x.id === id) : -1;
  const p = projects && idx >= 0 ? projects[idx] : null;

  usePageMeta(p?.name, p?.summary, p?.img);

  useEffect(() => {
    if (!p) return;
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.name,
      description: p.summary,
      image: `${SITE_URL}${p.img}`,
      dateCreated: String(p.year),
      locationCreated: p.loc,
      creator: { '@type': 'Organization', name: 'Shivakar Architects' },
    });
    document.head.appendChild(s);
    return () => s.remove();
  }, [p]);

  if (loading) return null;
  if (!projects || !p) return <NotFoundPage />;

  const next = projects[(idx + 1) % projects.length];
  const related = projects
    .filter(x => (x.id !== p.id && x.sector === p.sector) || (x.id !== p.id && x.region === p.region))
    .slice(0, 3);

  return <ProjectClient key={p.id} p={p} next={next} related={related} />;
}
