import { leads, subscribers } from '../services/stores.js';
import { sendLeadMail } from '../services/mailer.js';
import { EMAIL, str, clip } from '../utils/text.js';

export async function contact(req, res) {
  const b = req.body || {};
  // honeypot: bots fill the hidden field; real visitors never see it
  if (str(b.hp_extra_note) || str(b.website)) {
    console.warn('Contact form dropped by honeypot filter');
    return res.status(201).json({ ok: true });
  }
  const data = {
    name: clip(b.name, 120), email: clip(b.email, 200).toLowerCase(), phone: clip(b.phone, 40),
    type: clip(b.type, 60), message: clip(b.message, 5000), source: 'website',
  };
  if (!data.name || !data.message || !EMAIL.test(data.email)) {
    return res.status(400).json({ error: 'Please check the details you entered.' });
  }
  const lead = await leads.create({ ...data, status: 'new', priority: 'normal', value: 0, notes: [], mail: { status: 'pending' } });
  const mail = await sendLeadMail(lead); // a failed email never loses the lead; it can be resent from the CRM
  await leads.update(lead.id, { mail });
  res.status(201).json({ ok: true });
}

export async function subscribe(req, res) {
  const email = clip(req.body?.email, 200).toLowerCase();
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Please check the details you entered.' });
  if (!(await subscribers.all()).some(s => s.email === email)) await subscribers.create({ email });
  res.status(201).json({ ok: true });
}
