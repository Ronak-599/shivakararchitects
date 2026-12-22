'use client';

import { useState, type FormEvent } from 'react';
import { postJson } from '@/lib/data';

export default function ContactForm() {
  const [state, setState] = useState({ sent: false, sending: false, error: '' });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    setState({ sent: false, sending: true, error: '' });
    try {
      await postJson('/api/contact', body);
      setState({ sent: true, sending: false, error: '' });
    } catch (err) {
      setState({
        sent: false,
        sending: false,
        error: err instanceof Error ? err.message : 'Could not send message.',
      });
    }
  };

  return (
    <form onSubmit={submit}>
      {state.sent ? (
        <>
          <h3>Thank you.</h3>
          <p>Your message has been received. We will be in touch shortly.</p>
        </>
      ) : (
        <>
          <input name="name" required placeholder="Name" maxLength={120} />
          <input
            name="phone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Phone"
            pattern="[0-9+\-\s()]{10,20}"
            title="Enter a valid phone number (at least 10 digits)"
            maxLength={40}
          />
          <input name="email" type="email" autoComplete="email" placeholder="Email (optional)" />
          <input name="hp_agree" type="checkbox" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
          <select name="type" aria-label="Enquiry type">
            <option>General enquiry</option>
            <option>New project</option>
            <option>Renovation</option>
            <option>Career</option>
            <option>Related to my project</option>
          </select>
          <textarea name="message" rows={5} required placeholder="Message" maxLength={5000} />
          <button type="submit" className="btn" disabled={state.sending}>
            {state.sending ? 'SENDING...' : 'SEND MESSAGE'}
          </button>
          {state.error && <p role="alert">{state.error}</p>}
        </>
      )}
    </form>
  );
}
