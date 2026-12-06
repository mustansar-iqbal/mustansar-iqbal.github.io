import { education } from '../data/education';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="border-t border-line bg-paper-2/60 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader index="06" label="Education" title="Academic foundation." />
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
          {education.map((e, i) => (
            <li key={e.degree} className="bg-paper p-7 sm:p-9">
              <Reveal delay={i * 0.08}>
                <h3 className="display text-[clamp(1.6rem,2.6vw,2.4rem)]">{e.degree}</h3>
                <p className="mt-3 text-ink-2">{e.institution}</p>
                <p className="eyebrow mt-4">{e.location}</p>
                {e.status && (
                  <p className="mt-5 flex items-center gap-2 text-sm">
                    <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                    {e.status}
                  </p>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
