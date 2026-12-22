import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

// Leads are mailed to LEAD_TO. Sending uses SMTP (Gmail by default):
// set SMTP_USER and SMTP_PASS (a Gmail App Password) in backend/.env.
const { host, port, user, pass, from } = config.mail;
export const LEAD_TO = config.leadTo;
export const mailConfigured = () => !!(user && pass);

let transport;
const getTransport = () => transport ||= nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: { user, pass },
  connectionTimeout: 10000,
  socketTimeout: 15000,
});

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function sendLeadMail(lead) {
  if (!mailConfigured()) return { status: 'failed', error: 'Mail is not configured (set SMTP_USER and SMTP_PASS in backend/.env).' };
  const rows = [['Name', lead.name], ['Phone', lead.phone || '—'], ['Email', lead.email || '—'], ['Enquiry', lead.type || '—'], ['Source', lead.source || 'website']];
  try {
    await getTransport().sendMail({
      from: `"Shivakar Website" <${from}>`,
      to: LEAD_TO,
      ...(lead.email ? { replyTo: `"${lead.name.replace(/["\r\n]/g, '')}" <${lead.email}>` } : {}),
      subject: `New lead: ${lead.name} — ${lead.type || 'Enquiry'}`.replace(/[\r\n]/g, ' '),
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${lead.message}\n`,
      html: `<div style="font-family:Arial,sans-serif;max-width:560px">
        <h2 style="margin:0 0 12px">New website lead</h2>
        <table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) =>
          `<tr><td style="color:#777">${k}</td><td><b>${esc(v)}</b></td></tr>`).join('')}</table>
        <p style="white-space:pre-wrap;border-left:3px solid #c8102e;padding-left:12px;margin-top:16px">${esc(lead.message)}</p>
        <p style="color:#999;font-size:12px">${lead.email ? `Reply to this email to answer ${esc(lead.name)} directly.` : `No email given. Call ${esc(lead.name)} on ${esc(lead.phone)}.`} Manage the lead in the CRM at /admin.</p></div>`,
    });
    return { status: 'sent', sentAt: new Date().toISOString() };
  } catch (e) {
    console.error('Lead mail failed:', e.message);
    return { status: 'failed', error: e.message.slice(0, 300) };
  }
}
