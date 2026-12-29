import Link from 'next/link';

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="card card-link">
      <h3>{project.title}</h3>
      <p className="muted">{project.summary}</p>
      <div className="chips">
        {project.tools.slice(0, 4).map((t) => <span className="chip" key={t}>{t}</span>)}
      </div>
      <span className="link-arrow">View details &rarr;</span>
    </Link>
  );
}
