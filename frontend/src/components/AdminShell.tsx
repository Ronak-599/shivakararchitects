import { useEffect } from 'react';
import AdminApp from './admin/AdminApp';
import './admin/admin.css';

export default function AdminShell() {
  useEffect(() => {
    document.title = 'CRM';
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex,nofollow';
    document.head.appendChild(m);
    document.body.dataset.page = 'admin';
    return () => m.remove();
  }, []);
  return <div className="adm"><AdminApp /></div>;
}
