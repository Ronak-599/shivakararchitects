import { STATUSES, PRIORITIES } from '../models/index.js';
import { leads, subscribers } from '../services/stores.js';
import { sendLeadMail, mailConfigured, LEAD_TO } from '../services/mailer.js';
import { EMAIL, clip } from '../utils/text.js';

export async function overview(req, res) {
  const all = await leads.all();
  const now = Date.now();
  const day = 86400_000;
  const count = s => all.filter(l => l.status === s).length;
  const won = count('won'), lost = count('lost');
  const byDay = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now - (13 - i) * day).toISOString().slice(0, 10);
    return { date: d, count: all.filter(l => String(l.createdAt).slice(0, 10) === d).length };
  });
  const today = new Date().toISOString().slice(0, 10);
  res.json({
    total: all.length,
    byStatus: Object.fromEntries(STATUSES.map(s => [s, count(s)])),
    last7: all.filter(l => now - new Date(l.createdAt) < 7 * day).length,
    winRate: won + lost ? Math.round(won / (won + lost) * 100) : 0,
    wonValue: all.filter(l => l.status === 'won').reduce((a, l) => a + (l.value || 0), 0),
    pipelineValue: all.filter(l => ['qualified', 'proposal'].includes(l.status)).reduce((a, l) => a + (l.value || 0), 0),
    followUpsDue: all.filter(l => l.followUp && l.followUp <= today && !['won', 'lost'].includes(l.status)).length,
    mailFailed: all.filter(l => l.mail?.status === 'failed').length,
    byDay,
    subscribers: (await subscribers.all()).length,
    storage: leads.mode(),
    mail: { configured: mailConfigured(), to: LEAD_TO },
  });
}

export const listLeads = async (req, res) => res.json(await leads.all());

export async function exportCsv(req, res) {
  const cell = v => {
    let s = String(v ?? '').replace(/\r?\n/g, ' ');
    if (/^[=+\-@]/.test(s)) s = `'${s}`; // neutralise spreadsheet formulas
    return `"${s.replace(/"/g, '""')}"`;
  };
  const cols = ['createdAt', 'name', 'email', 'phone', 'type', 'status', 'priority', 'value', 'followUp', 'source', 'message'];
  const rows = (await leads.all()).map(l => cols.map(c => cell(l[c])).join(','));
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="leads.csv"');
  res.send('\uFEFF' + [cols.join(','), ...rows].join('\r\n'));
}

export async function createLead(req, res) {
  const b = req.body || {};
  const data = { name: clip(b.name, 120), email: clip(b.email, 200).toLowerCase(), phone: clip(b.phone, 40), type: clip(b.type, 60), message: clip(b.message) || '(added manually)' };
  if (!data.name || !EMAIL.test(data.email)) return res.status(400).json({ error: 'Name and a valid email are required.' });
  const source = ['phone', 'referral', 'walk-in', 'other'].includes(b.source) ? b.source : 'other';
  res.status(201).json(await leads.create({ ...data, source, status: 'new', priority: 'normal', value: 0, notes: [], mail: { status: 'skipped' } }));
}

export async function updateLead(req, res) {
  const b = req.body || {};
  const patch = {};
  if (b.status !== undefined) { if (!STATUSES.includes(b.status)) return res.status(400).json({ error: 'Invalid status.' }); patch.status = b.status; }
  if (b.priority !== undefined) { if (!PRIORITIES.includes(b.priority)) return res.status(400).json({ error: 'Invalid priority.' }); patch.priority = b.priority; }
  if (b.value !== undefined) { const v = Number(b.value); if (!(v >= 0) || v > 1e12) return res.status(400).json({ error: 'Invalid value.' }); patch.value = v; }
  if (b.followUp !== undefined) { if (b.followUp && !/^\d{4}-\d{2}-\d{2}$/.test(b.followUp)) return res.status(400).json({ error: 'Invalid date.' }); patch.followUp = b.followUp || ''; }
  for (const [k, n] of [['name', 120], ['phone', 40], ['type', 60]]) if (b[k] !== undefined) patch[k] = clip(b[k], n);
  if (b.email !== undefined) { if (!EMAIL.test(clip(b.email, 200))) return res.status(400).json({ error: 'Invalid email.' }); patch.email = clip(b.email, 200).toLowerCase(); }
  const lead = await leads.update(req.params.id, patch);
  lead ? res.json(lead) : res.status(404).json({ error: 'Lead not found.' });
}

export async function addNote(req, res) {
  const note = clip(req.body?.text, 2000);
  if (!note) return res.status(400).json({ error: 'Note is empty.' });
  const lead = await leads.push(req.params.id, 'notes', { text: note, at: new Date().toISOString() });
  lead ? res.json(lead) : res.status(404).json({ error: 'Lead not found.' });
}

export async function resendMail(req, res) {
  const lead = await leads.get(req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found.' });
  const mail = await sendLeadMail(lead);
  res.json(await leads.update(lead.id, { mail }));
}

export async function deleteLead(req, res) {
  (await leads.remove(req.params.id)) ? res.json({ ok: true }) : res.status(404).json({ error: 'Lead not found.' });
}

export const listSubscribers = async (req, res) => res.json(await subscribers.all());

export async function deleteSubscriber(req, res) {
  (await subscribers.remove(req.params.id)) ? res.json({ ok: true }) : res.status(404).json({ error: 'Not found.' });
}
