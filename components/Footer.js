import Link from 'next/link';
import { site, navLinks } from '../data/site';

export default function Footer() {
  const renderedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong>{site.name}</strong>
          <p className="muted">{site.title}</p>
        </div>
        <div className="footer-links">
          {navLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-links">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${site.email}`}>Email</a>
          {site.github ? <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a> : null}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; {new Date().getFullYear()} {site.name}</span>
        <span>Server-rendered with Next.js at {renderedAt} IST</span>
      </div>
    </footer>
  );
}
