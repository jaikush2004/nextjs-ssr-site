import Link from 'next/link';
import { site, skillGroups } from '../data/site';
import { projects } from '../data/projects';
import { posts } from '../data/posts';
import ProjectCard from '../components/ProjectCard';
import PostCard from '../components/PostCard';

export default function HomePage() {
  const stats = [
    { value: projects.length, label: 'Projects' },
    { value: skillGroups.reduce((n, g) => n + g.items.length, 0), label: 'Skills' },
    { value: posts.length, label: 'Technical notes' },
    { value: 'AWS', label: 'Cloud platform' },
  ];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge">Open to {site.openTo}</span>
            <h1>
              Hi, I am <span className="accent">{site.shortName}</span>.
              <br />
              {site.title}.
            </h1>
            <p className="lead">{site.tagline}</p>
            <p className="muted">{site.intro}</p>
            <div className="btn-row">
              <Link href="/projects" className="btn btn-primary">View my projects</Link>
              <Link href="/contact" className="btn btn-ghost">Contact me</Link>
            </div>
          </div>

          <div className="terminal" aria-hidden="true">
            <div className="terminal-bar"><span /><span /><span /></div>
            <pre>{`$ git push origin main
> CI: build passed
> CD: deploying to EC2...
$ pm2 list
 nextjs-ssr-site   online
$ curl -I localhost/api/health
 HTTP/1.1 200 OK
$ _`}</pre>
          </div>
        </div>
      </section>

      <section className="container stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      <section className="section container">
        <h2 className="section-title">Skills</h2>
        <p className="section-sub">Tools I have worked with hands-on.</p>
        <div className="grid grid-4">
          {skillGroups.map((g) => (
            <div className="card" key={g.title}>
              <h3>{g.title}</h3>
              <div className="chips">
                {g.items.map((i) => <span className="chip" key={i}>{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Featured projectss</h2>
              <p className="section-sub">Real setups on AWS, Linux and CI/CD.</p>
            </div>
            <Link href="/projects" className="link-arrow">All projectss &rarr;</Link>
          </div>
          <div className="grid grid-3">
            {projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <h2 className="section-title">Latest notes</h2>
            <p className="section-sub">Things I learned while building and deploying.</p>
          </div>
          <Link href="/blog" className="link-arrow">All notes &rarr;</Link>
        </div>
        <div className="grid grid-3">
          {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>

      <section className="container">
        <div className="cta">
          <h2>Looking for a DevOps or Cloud engineer?</h2>
          <p>I am available to join immediately and keen to work on real infrastructure.</p>
          <Link href="/contact" className="btn btn-light">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
