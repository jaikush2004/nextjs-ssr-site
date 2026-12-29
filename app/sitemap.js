import { projects } from '../data/projects';
import { posts } from '../data/posts';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const pages = ['', '/projects', '/blog', '/about', '/contact', '/status'].map((p) => ({
    url: `${base}${p}`,
  }));
  const projectPages = projects.map((p) => ({ url: `${base}/projects/${p.slug}` }));
  const postPages = posts.map((p) => ({ url: `${base}/blog/${p.slug}` }));
  return [...pages, ...projectPages, ...postPages];
}
