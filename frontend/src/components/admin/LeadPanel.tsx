import { useState } from 'react';
import { api, STATUSES, type Lead } from './types';

export default function LeadPanel({ lead, onChange, onDelete, onClose }: {
  lead: Lead; onChange: (l: Lead) => void; onDelete: (id: string) => void; onClose: () => void;
}) {
  const [note, setNote] = useState('');
  const [value, setValue] = useState(String(lead.value || ''));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const run = async (fn: () => Promise<Lead | void>) => {
    setBusy(true); setMsg('');
    try { const l = await fn(); if (l) onChange(l); } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  };
  const patch = (p: Partial<Lead>) => run(() => api<Lead>(`/leads/${lead.id}`, 'PATCH', p));

  return (
    <aside className="adm-panel" role="dialog" aria-label="Lead details">
      <button className="adm-x" onClick={onClose} aria-label="Close">×</button>
      <h2>{lead.name}</h2>
      <p className="adm-links">
        {lead.email ? <a href={`mailto:${lead.email}?subject=${encodeURIComponent('Re: your enquiry — Shivakar Architects')}`}>{lead.email}</a> : <span>No email</span>}
        {lead.phone && <a href={`tel:${lead.phone}`}>{lead.phone}</a>}
        {lead.phone && <a href={`https://wa.me/${lead.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>}
      </p>
      <p className="adm-meta">{lead.type || 'Enquiry'} · via {lead.source || 'website'} · {new Date(lead.createdAt).toLocaleString('en-GB')}</p>
      <blockquote>{lead.message}</blockquote>

      <div className="adm-grid">
        <label>Status
          <select value={lead.status} disabled={busy} onChange={e => patch({ status: e.target.value as Lead['status'] })}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Priority
          <select value={lead.priority} disabled={busy} onChange={e => patch({ priority: e.target.value as Lead['priority'] })}>
            <option>low</option><option>normal</option><option>high</option>
          </select>
        </label>
        <label>Follow-up date
          <input type="date" value={lead.followUp || ''} disabled={busy} onChange={e => patch({ followUp: e.target.value })} />
        </label>
        <label>Deal value (₹)
          <input type="number" min="0" value={value} onChange={e => setValue(e.target.value)} onBlur={() => Number(value) !== (lead.value || 0) && patch({ value: Number(value) || 0 })} />
        </label>
      </div>

      <h3>Email notification</h3>
      <p className="adm-meta">
        {lead.mail?.status === 'sent' && `Sent to the studio inbox ${lead.mail.sentAt ? new Date(lead.mail.sentAt).toLocaleString('en-GB') : ''}`}
        {lead.mail?.status === 'failed' && `Failed: ${lead.mail.error}`}
        {lead.mail?.status === 'skipped' && 'Not emailed (added manually).'}
        {lead.mail?.status === 'pending' && 'Pending.'}
        {!lead.mail?.status && 'Not sent.'}
      </p>
      <button className="adm-btn ghost" disabled={busy} onClick={() => run(() => api<Lead>(`/leads/${lead.id}/resend`, 'POST'))}>Resend email</button>

      <h3>Notes</h3>
      <ul className="adm-notes">
        {[...(lead.notes || [])].reverse().map((n, i) => <li key={i}><small>{new Date(n.at).toLocaleString('en-GB')}</small>{n.text}</li>)}
        {!lead.notes?.length && <li className="adm-meta">No notes yet.</li>}
      </ul>
      <div className="adm-form">
        <textarea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="Add a call note or next step…" />
        <button className="adm-btn" disabled={busy || !note.trim()} onClick={() => run(async () => { const l = await api<Lead>(`/leads/${lead.id}/notes`, 'POST', { text: note }); setNote(''); return l; })}>Add note</button>
      </div>

      {msg && <p className="adm-err">{msg}</p>}
      <button className="adm-del" disabled={busy} onClick={() => confirm(`Delete ${lead.name}? This cannot be undone.`) && run(async () => { await api(`/leads/${lead.id}`, 'DELETE'); onDelete(lead.id); })}>Delete lead</button>
    </aside>
  );
}
