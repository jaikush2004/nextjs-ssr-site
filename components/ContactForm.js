'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Sending...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus({ type: 'success', text: data.message });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  return (
    <form onSubmit={onSubmit} className="form">
      <label>
        Name
        <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" value={form.message} onChange={onChange} placeholder="How can I help?" required />
      </label>
      <button type="submit" className="btn btn-primary" disabled={status.type === 'loading'}>
        {status.type === 'loading' ? 'Sending...' : 'Send message'}
      </button>
      {status.text && status.type !== 'loading' ? (
        <p className={status.type === 'success' ? 'msg msg-ok' : 'msg msg-err'}>{status.text}</p>
      ) : null}
    </form>
  );
}
