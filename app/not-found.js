import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container page center">
      <h1 className="page-title">404</h1>
      <p className="page-sub">This page could not be found.</p>
      <Link href="/" className="btn btn-primary">Back to home</Link>
    </section>
  );
}
