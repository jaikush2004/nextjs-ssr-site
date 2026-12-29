import { projects } from '../../data/projects';
import ProjectCard from '../../components/ProjectCard';

export const metadata = {
  title: 'Projects',
  description: 'Hands-on DevOps and cloud projects on AWS, Linux and CI/CD.',
};

export default function ProjectsPage() {
  return (
    <section className="container page">
      <h1 className="page-title">Projects</h1>
      <p className="page-sub">Hands-on work across AWS, Linux, automation and CI/CD.</p>
      <div className="grid grid-3">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </section>
  );
}
