import { useSearchParams } from 'react-router-dom';
import ProjectsClient from '@/components/ProjectsClient';
import { useProjects } from '@/context/ProjectsContext';
import usePageMeta from '@/lib/usePageMeta';

export default function ProjectsPage() {
  usePageMeta(
    'Architecture',
    'Explore architectural works by Shivakar Architects across apartments, bungalows and mixed-use commercial developments.',
  );
  const { data: projects } = useProjects();
  const [params] = useSearchParams();
  if (!projects) return null;

  return (
    <ProjectsClient
      projects={projects}
      initialSector={params.get('sector') || 'All'}
      initialStatus={params.get('status') || 'All'}
      initialQuery={params.get('q') || ''}
    />
  );
}
