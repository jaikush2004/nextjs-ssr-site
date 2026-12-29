import Link from 'next/link';
import { site, skillGroups, learning } from '../../data/site';

export const metadata = {
  title: 'About',
  description: `About ${site.name}, ${site.title}.`,
};

export default function AboutPage() {
  return (
    <section className="container page">
      <h1 className="page-title">About me</h1>
      <p className="page-sub">{site.title} based in {site.location}.</p>

      <div className="two-col">
        <div>
          <p>
            I am a Computer Science graduate who enjoys taking applications from code to production.
            I like working close to the server: deploying apps on AWS EC2, automating routine work with Bash,
            setting up monitoring and alerts, and building CI/CD pipelines so releases are repeatable.
          </p>
          <p>
            I learn by building and troubleshooting real systems, and I document what I learn so that I
            can repeat it quickly. I am comfortable with Linux, and I am now extending my skills towards
            containers and infrastructure as code.
          </p>
          <p>I am open to {site.openTo}.</p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn-primary">Contact me</Link>
            <Link href="/projects" className="btn btn-ghost">See my work</Link>
          </div>
        </div>

        <div className="stack">
          <div className="card">
            <h3>Education</h3>
            <p className="strong">B.Tech in Computer Science and Engineering</p>
            <p className="muted">Neelam College of Engineering and Technology, Agra</p>
            <p className="muted">Graduated 2026</p>
          </div>
          <div className="card">
            <h3>Currently learning</h3>
            <div className="chips">
              {learning.map((l) => <span className="chip" key={l}>{l}</span>)}
            </div>
          </div>
        </div>
      </div>

      <h2 className="section-title mt">Skills</h2>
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
  );
}
