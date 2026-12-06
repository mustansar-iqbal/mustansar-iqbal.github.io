import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="03" label="Featured projects" title="Systems, research, and the engineering behind them." />
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
        <div className="border-t border-ink" />
      </div>
    </section>
  );
}
