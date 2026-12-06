import { skills } from '../data/skills';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-paper-2/60 py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="04" label="Technical skills" title="Technologies and capabilities used across my work." />
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06}>
              <h3 className="display border-b border-ink pb-3 text-2xl">{g.title}</h3>
              <ul className="grid grid-cols-2 gap-x-4 font-mono text-sm sm:block">
                {g.items.map((s) => (
                  <li key={s} className="border-b border-line py-2">{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
