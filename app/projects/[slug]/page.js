import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '../../../data/projects';

function findProject(slug) {
  return projects.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = findProject(slug);
  return project
    ? { title: project.title, description: project.summary }
    : { title: 'Project not found' };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <article className="container page narrow">
      <Link href="/projects" className="back">&larr; All projects</Link>
      <h1 className="page-title">{project.title}</h1>
      <p className="page-sub">{project.summary}</p>

      <div className="chips mb">
        {project.tools.map((t) => <span className="chip" key={t}>{t}</span>)}
      </div>

      <h2>The problem</h2>
      <p>{project.problem}</p>

      <h2>What I did</h2>
      <ul className="bullets">
        {project.steps.map((s) => <li key={s}>{s}</li>)}
      </ul>

      <h2>Outcome</h2>
      <p>{project.outcome}</p>
    </article>
  );
}
