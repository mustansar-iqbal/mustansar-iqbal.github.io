import { ArrowUpRight } from 'lucide-react';
import { research } from '../data/research';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Research() {
  return (
    <section id="research" className="bg-ink py-24 text-paper lg:py-36">
      <div className="wrap">
        <SectionHeader index="07" label="Research" title={research.title} inverse />

        <Reveal className="max-w-4xl">
          <p className="display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-snug">{research.overview}</p>
          <p className="mt-6 flex items-start gap-3 border-l-2 border-accent pl-4 text-sm text-paper/70">
            <span>
              <strong className="font-medium text-paper">{research.status.label}.</strong> {research.status.note}
            </span>
          </p>
        </Reveal>

        <div className="mt-20 grid gap-x-12 gap-y-14 border-t border-paper/15 pt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h3 className="eyebrow !text-accent">Research dimensions</h3>
            <ol className="mt-4 divide-y divide-paper/15 border-y border-paper/15">
              {research.dimensions.map((d, i) => (
                <li key={d} className="grid grid-cols-[2.25rem_1fr] py-3 text-paper/90">
                  <span className="font-mono text-xs leading-6 text-paper/50">{String(i + 1).padStart(2, '0')}</span>
                  {d}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <h3 className="eyebrow !text-accent">Resources &amp; experimental interests</h3>
            <ul className="mt-4 divide-y divide-paper/15 border-y border-paper/15">
              {research.resources.map((r) => (
                <li key={r.name} className="py-4">
                  {r.href ? (
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display text-2xl text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-accent"
                    >
                      {r.name} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  ) : (
                    <p className="font-display text-2xl text-paper">{r.name}</p>
                  )}
                  <p className="mt-1 text-sm text-paper/70">{r.note}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
