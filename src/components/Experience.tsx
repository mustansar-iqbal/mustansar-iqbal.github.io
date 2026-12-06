import { experience } from '../data/experience';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="05" label="Experience" title="Where I'm building now." />
        <ol className="relative ml-2 border-l border-ink/30 lg:ml-0">
          {experience.map((e) => (
            <li key={e.company} className="relative pb-14 pl-8 last:pb-0 lg:grid lg:grid-cols-12 lg:gap-8 lg:pl-12">
              <span
                aria-hidden
                className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${e.current ? 'bg-accent ring-4 ring-accent/25' : 'bg-paper ring-1 ring-ink/40'}`}
              />
              <Reveal className="lg:col-span-4">
                <p className="eyebrow">{e.period}</p>
                <p className="mt-2 text-sm text-ink-2">{e.placeholder ? 'Placeholder' : e.current ? 'Current' : ''}</p>
              </Reveal>
              <Reveal delay={0.08} className={`mt-4 lg:col-span-8 lg:mt-0 ${e.placeholder ? 'border border-dashed border-ink/30 p-6 text-mute' : ''}`}>
                <h3 className="display text-[clamp(1.7rem,3vw,2.6rem)]">{e.role}</h3>
                <p className="mt-1 text-lg">{e.company}</p>
                <p className="mt-4 max-w-2xl text-ink-2">{e.summary}</p>
                {e.highlights.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {e.highlights.map((h) => (
                      <li key={h} className="chip">{h}</li>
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
