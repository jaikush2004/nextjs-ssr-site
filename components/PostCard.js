import Link from 'next/link';
import { formatDate } from '../data/posts';

export default function PostCard({ post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card card-link">
      <p className="meta">{formatDate(post.date)} &middot; {post.readTime}</p>
      <h3>{post.title}</h3>
      <p className="muted">{post.excerpt}</p>
      <div className="chips">
        {post.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
      </div>
    </Link>
  );
}
