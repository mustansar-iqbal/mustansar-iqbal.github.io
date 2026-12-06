import { skillTiers } from '../data/skills';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-paper-2/60 py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="04" label="Technical skills" title="Technologies and capabilities used across my work." />
        <div className="space-y-20">
          {skillTiers.map((tier, t) => (
            <div key={tier.title}>
              <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-ink pb-3">
                <h3 className="display text-[clamp(1.5rem,2.4vw,2.1rem)]">{tier.title}</h3>
                <p className="text-sm text-ink-2">{tier.note}</p>
              </Reveal>
              <div
                className={`grid gap-x-10 gap-y-10 sm:grid-cols-2 ${t === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}
              >
                {tier.groups.map((g, i) => (
                  <Reveal key={g.title} delay={i * 0.05}>
                    <h4 className="eyebrow border-b border-line pb-2 !text-ink">{g.title}</h4>
                    <ul className="font-mono text-sm">
                      {g.items.map((s) => (
                        <li key={s} className="border-b border-line py-2">{s}</li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
