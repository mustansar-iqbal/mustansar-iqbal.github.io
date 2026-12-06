import { experience } from '../data/experience';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="05" label="Professional experience" title="Where I've built and shipped." />
        <ol className="relative ml-2 border-l border-ink/30 lg:ml-0">
          {experience.map((e) => (
            <li key={e.company} className="relative pb-16 pl-8 last:pb-0 lg:grid lg:grid-cols-12 lg:gap-8 lg:pl-12">
              <span
                aria-hidden
                className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${e.current ? 'bg-accent ring-4 ring-accent/25' : 'bg-paper ring-1 ring-ink/40'}`}
              />
              <Reveal className="lg:col-span-3">
                <p className="eyebrow">{e.location}</p>
              </Reveal>
              <Reveal delay={0.08} className="mt-4 lg:col-span-9 lg:mt-0">
                <h3 className={`display ${e.featured ? 'text-[clamp(2rem,3.6vw,3.2rem)]' : 'text-[clamp(1.5rem,2.6vw,2.2rem)]'}`}>
                  {e.role}
                </h3>
                <p className="mt-1 text-lg">{e.company}</p>
                {e.summary && <p className="display mt-5 max-w-2xl text-xl italic leading-snug text-ink-2">{e.summary}</p>}
                <ul className="mt-6 max-w-3xl space-y-2.5 text-ink-2">
                  {e.responsibilities.map((r) => (
                    <li key={r} className="flex gap-3">
                      <span aria-hidden className="text-accent">—</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                {e.technologies.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {e.technologies.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
