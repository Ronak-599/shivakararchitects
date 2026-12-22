import { useLayoutEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { LightboxProvider } from './Lightbox';
import useReveal from '@/lib/useReveal';
import { useProjects } from '@/context/ProjectsContext';

function resolvePage(pathname: string): string {
  if (/^\/projects\/.+/.test(pathname)) return 'project';
  const seg = pathname.split('/')[1];
  return seg || 'home';
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const page = resolvePage(pathname);
  const projects = useProjects().data ?? [];

  useLayoutEffect(() => {
    document.body.dataset.page = page;
  }, [page]);

  // like Next.js: scroll to #anchor if present, otherwise to top on navigation
  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) return void el.scrollIntoView();
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useReveal();

  return (
    <LightboxProvider>
      <Header projects={projects} page={page} />
      <main>{children}</main>
      <Footer projects={projects} />
    </LightboxProvider>
  );
}
