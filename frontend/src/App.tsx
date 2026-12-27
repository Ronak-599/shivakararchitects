import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import SiteShell from '@/components/SiteShell';
import AdminShell from '@/components/AdminShell';
import HomePage from '@/pages/HomePage';
import ProjectsPage from '@/pages/ProjectsPage';
import ProjectPage from '@/pages/ProjectPage';
import InteriorsPage from '@/pages/InteriorsPage';
import StudioPage from '@/pages/StudioPage';
import NewsPage from '@/pages/NewsPage';
import ContactPage from '@/pages/ContactPage';
import ConstructionPage from '@/pages/ConstructionPage';
import NotFoundPage from '@/pages/NotFoundPage';

export default function App() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return <AdminShell />;

  return (
    <SiteShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
        <Route path="/interiors" element={<InteriorsPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/construction" element={<ConstructionPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteShell>
  );
}
