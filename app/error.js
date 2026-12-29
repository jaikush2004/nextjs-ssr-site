'use client';

export default function Error({ error, reset }) {
  return (
    <section className="container page center">
      <h1 className="page-title">Something went wrong</h1>
      <p className="page-sub">{error.message}</p>
      <button className="btn btn-primary" onClick={() => reset()}>Try again</button>
    </section>
  );
}
