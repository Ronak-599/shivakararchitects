import { apiUrl } from '@/lib/config';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { api, STATUSES, type Lead, type Overview, type Status } from './types';
import LeadPanel from './LeadPanel';

const money = (n: number) => '₹' + n.toLocaleString('en-IN');
const when = (d: string) => new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const today = () => new Date().toISOString().slice(0, 10);

function Login({ enabled, onDone }: { enabled: boolean; onDone: () => void }) {
  const [err, setErr] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get('password'));
    try { await api('/login', 'POST', { password }); onDone(); } catch (x) { setErr((x as Error).message); }
  };
  return (
    <div className="adm-login">
      <form className="adm-form" onSubmit={submit}>
        <h1>Shivakar CRM</h1>
        {!enabled && <p className="adm-err">The CRM is disabled. Set ADMIN_PASSWORD (8+ characters) in server/.env and restart the server.</p>}
        <input name="password" type="password" placeholder="Password" autoFocus required />
        <button className="adm-btn" type="submit">Sign in</button>
        {err && <p className="adm-err" role="alert">{err}</p>}
      </form>
    </div>
  );
}

function AddLead({ onAdded, onClose }: { onAdded: () => void; onClose: () => void }) {
  const [err, setErr] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try { await api('/leads', 'POST', Object.fromEntries(new FormData(e.currentTarget))); onAdded(); onClose(); } catch (x) { setErr((x as Error).message); }
  };
  return (
    <div className="adm-modal" onClick={onClose}>
      <form className="adm-form adm-card" onClick={e => e.stopPropagation()} onSubmit={submit}>
        <h2>Add lead</h2>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="phone" placeholder="Phone" />
        <input name="type" placeholder="Enquiry type (e.g. New project)" />
        <select name="source" defaultValue="phone">
          <option value="phone">Phone call</option><option value="referral">Referral</option>
          <option value="walk-in">Walk-in</option><option value="other">Other</option>
        </select>
        <textarea name="message" rows={3} placeholder="Notes / requirement" />
        {err && <p className="adm-err">{err}</p>}
        <div className="adm-row"><button className="adm-btn" type="submit">Add</button><button className="adm-btn ghost" type="button" onClick={onClose}>Cancel</button></div>
      </form>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [ov, setOv] = useState<Overview | null>(null);
  const [filter, setFilter] = useState<Status | 'all' | 'due'>('all');
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    try {
      const [l, o] = await Promise.all([api<Lead[]>('/leads'), api<Overview>('/overview')]);
      setLeads(l); setOv(o); setErr('');
    } catch (x) {
      if ((x as { status?: number }).status === 401) onLogout(); else setErr((x as Error).message);
    }
  }, [onLogout]);

  useEffect(() => {
    load();
    const t = setInterval(load, 30000); // pick up new website leads
    return () => clearInterval(t);
  }, [load]);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return leads.filter(l =>
      (filter === 'all' || (filter === 'due' ? l.followUp && l.followUp <= today() && l.status !== 'won' && l.status !== 'lost' : l.status === filter)) &&
      (!s || `${l.name} ${l.email} ${l.phone || ''} ${l.type || ''} ${l.message}`.toLowerCase().includes(s)));
  }, [leads, filter, q]);

  const open = leads.find(l => l.id === openId) || null;
  const replace = (l: Lead) => { setLeads(p => p.map(x => (x.id === l.id ? l : x))); api<Overview>('/overview').then(setOv).catch(() => {}); };
  const remove = (id: string) => { setLeads(p => p.filter(x => x.id !== id)); setOpenId(null); api<Overview>('/overview').then(setOv).catch(() => {}); };
  const max = Math.max(1, ...(ov?.byDay.map(d => d.count) || [1]));

  return (
    <div className="adm-wrap">
      <header className="adm-top">
        <h1>Shivakar CRM</h1>
        <div className="adm-row">
          <button className="adm-btn" onClick={() => setAdding(true)}>+ Add lead</button>
          <a className="adm-btn ghost" href={apiUrl('/api/admin/leads.csv')}>Export CSV</a>
          <button className="adm-btn ghost" onClick={async () => { await api('/logout', 'POST'); onLogout(); }}>Sign out</button>
        </div>
      </header>

      {err && <p className="adm-err">{err}</p>}
      {ov && !ov.mail.configured && <p className="adm-warn">Email is not configured, so leads are saved here but not emailed to {ov.mail.to}. Add SMTP_USER and SMTP_PASS (Gmail App Password) to server/.env and restart.</p>}
      {ov && ov.mailFailed > 0 && <p className="adm-warn">{ov.mailFailed} lead email(s) failed to send. Open the lead and press “Resend email”.</p>}
      {ov && ov.storage === 'file' && <p className="adm-note">MongoDB is offline — leads are stored in server/data/leads.store.json.</p>}

      {ov && (
        <section className="adm-stats">
          <div><span>Total leads</span><b>{ov.total}</b></div>
          <div><span>New</span><b>{ov.byStatus.new}</b></div>
          <div><span>Last 7 days</span><b>{ov.last7}</b></div>
          <div><span>Follow-ups due</span><b>{ov.followUpsDue}</b></div>
          <div><span>Win rate</span><b>{ov.winRate}%</b></div>
          <div><span>Pipeline value</span><b>{money(ov.pipelineValue)}</b></div>
          <div><span>Won value</span><b>{money(ov.wonValue)}</b></div>
          <div><span>Subscribers</span><b>{ov.subscribers}</b></div>
          <div className="adm-chart" aria-label="Leads per day, last 14 days">
            {ov.byDay.map(d => <i key={d.date} title={`${d.date}: ${d.count}`} style={{ height: `${Math.max(4, (d.count / max) * 100)}%` }} />)}
            <span>Last 14 days</span>
          </div>
        </section>
      )}

      <div className="adm-bar">
        <div className="adm-tabs">
          {(['all', ...STATUSES, 'due'] as const).map(s => (
            <button key={s} className={filter === s ? 'on' : ''} onClick={() => setFilter(s)}>
              {s === 'due' ? 'Follow-up due' : s}
              {ov && s !== 'due' && <em>{s === 'all' ? ov.total : ov.byStatus[s]}</em>}
            </button>
          ))}
        </div>
        <input className="adm-search" placeholder="Search name, email, phone, message…" value={q} onChange={e => setQ(e.target.value)} />
      </div>

      <div className="adm-table">
        <table>
          <thead><tr><th>Received</th><th>Lead</th><th>Enquiry</th><th>Status</th><th>Priority</th><th>Follow-up</th><th>Value</th></tr></thead>
          <tbody>
            {shown.map(l => (
              <tr key={l.id} className={l.id === openId ? 'sel' : ''} onClick={() => setOpenId(l.id)}>
                <td>{when(l.createdAt)}</td>
                <td><b>{l.name}</b><small>{[l.phone, l.email].filter(Boolean).join(' · ')}</small></td>
                <td>{l.type || '—'}<small>{l.message.slice(0, 70)}{l.message.length > 70 ? '…' : ''}</small></td>
                <td><span className={`pill s-${l.status}`}>{l.status}</span>{l.mail?.status === 'failed' && <span className="pill s-lost" title={l.mail.error}>mail failed</span>}</td>
                <td className={`pr-${l.priority}`}>{l.priority}</td>
                <td className={l.followUp && l.followUp <= today() && l.status !== 'won' && l.status !== 'lost' ? 'due' : ''}>{l.followUp || '—'}</td>
                <td>{l.value ? money(l.value) : '—'}</td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={7} className="adm-empty">{leads.length ? 'No leads match.' : 'No leads yet. Messages sent from the Contact page appear here.'}</td></tr>}
          </tbody>
        </table>
      </div>

      {open && <LeadPanel key={open.id} lead={open} onChange={replace} onDelete={remove} onClose={() => setOpenId(null)} />}
      {adding && <AddLead onAdded={load} onClose={() => setAdding(false)} />}
    </div>
  );
}

export default function AdminApp() {
  const [auth, setAuth] = useState<{ enabled: boolean; authed: boolean } | null>(null);
  const check = useCallback(() => api<{ enabled: boolean; authed: boolean }>('/me').then(setAuth).catch(() => setAuth({ enabled: true, authed: false })), []);
  useEffect(() => { check(); }, [check]);
  if (!auth) return <div className="adm-login"><p>Loading…</p></div>;
  return auth.authed ? <Dashboard onLogout={check} /> : <Login enabled={auth.enabled} onDone={check} />;
}
