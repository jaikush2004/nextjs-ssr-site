import Link from 'next/link';
import { posts, allTags } from '../../data/posts';
import PostCard from '../../components/PostCard';

export const metadata = {
  title: 'Notes',
  description: 'Short technical notes on AWS, Linux, CI/CD and Next.js.',
};

const first = (v) => (Array.isArray(v) ? v[0] : v || '');

export default async function BlogPage({ searchParams }) {
  const sp = await searchParams;
  const q = first(sp.q).trim();
  const tag = first(sp.tag).trim();

  // Filtering server par hoti hai: URL badlo, naya HTML aata hai (SSR)
  const filtered = posts.filter((p) => {
    const matchesTag = !tag || p.tags.includes(tag);
    const text = `${p.title} ${p.excerpt} ${p.tags.join(' ')}`.toLowerCase();
    const matchesQuery = !q || text.includes(q.toLowerCase());
    return matchesTag && matchesQuery;
  });

  return (
    <section className="container page">
      <h1 className="page-title">Notes</h1>
      <p className="page-sub">Short write-ups from my learning and deployments.</p>

      <form method="get" action="/blog" className="search">
        <input type="search" name="q" defaultValue={q} placeholder="Search notes (try: pm2, nginx, aws)" />
        {tag ? <input type="hidden" name="tag" value={tag} /> : null}
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      <div className="chips mb">
        <Link href="/blog" className={!tag ? 'chip chip-active' : 'chip'}>All</Link>
        {allTags.map((t) => (
          <Link key={t} href={`/blog?tag=${encodeURIComponent(t)}`} className={tag === t ? 'chip chip-active' : 'chip'}>
            {t}
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty">No notes found. Try a different search.</p>
      ) : (
        <div className="grid grid-3">
          {filtered.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      )}
    </section>
  );
}
