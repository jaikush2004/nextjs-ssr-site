import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, formatDate } from '../../../data/posts';

function findPost(slug) {
  return posts.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = findPost(slug);
  return post
    ? { title: post.title, description: post.excerpt }
    : { title: 'Note not found' };
}

function Block({ block }) {
  if (block.t === 'h') return <h2>{block.v}</h2>;
  if (block.t === 'ul') return <ul className="bullets">{block.v.map((i) => <li key={i}>{i}</li>)}</ul>;
  if (block.t === 'code') return <pre className="code"><code>{block.v}</code></pre>;
  return <p>{block.v}</p>;
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  return (
    <article className="container page narrow">
      <Link href="/blog" className="back">&larr; All notes</Link>
      <h1 className="page-title">{post.title}</h1>
      <p className="meta">{formatDate(post.date)} &middot; {post.readTime}</p>
      <div className="chips mb">
        {post.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
      </div>
      {post.content.map((b, i) => <Block key={i} block={b} />)}
    </article>
  );
}
