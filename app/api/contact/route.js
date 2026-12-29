import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const message = String(body.message || '').trim();

  if (name.length < 2) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  }
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json({ error: 'Message should be at least 10 characters.' }, { status: 400 });
  }
  if (message.length > 2000) {
    return NextResponse.json({ error: 'Message is too long.' }, { status: 400 });
  }

  // Abhi message PM2 ke logs mein dikhega: pm2 logs
  // Baad mein yahan email bhejne ka code (jaise AWS SES) jod sakte ho.
  console.log('[contact]', JSON.stringify({ name, email, message, at: new Date().toISOString() }));

  return NextResponse.json({ message: 'Thank you! Your message has been received.' });
}
