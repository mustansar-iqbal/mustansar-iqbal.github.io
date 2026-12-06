import { ArrowUpRight } from 'lucide-react';
import { research, type Stage } from '../data/research';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const stageLabel: Record<Stage, string> = { ongoing: 'Ongoing', planned: 'Planned', none: 'Not yet available' };
const stageDot: Record<Stage, string> = {
  ongoing: 'bg-accent',
  planned: 'border border-paper/60',
  none: 'border border-dashed border-paper/40',
};

function Block({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <h3 className="eyebrow !text-accent">{title}</h3>
      <div className="mt-4 text-paper/80">{children}</div>
    </Reveal>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="text-accent">→</span>
          {i}
        </li>
      ))}
    </ul>
  );
}

export default function Research() {
  return (
    <section id="research" className="bg-ink py-24 text-paper lg:py-36">
      <div className="wrap">
        <SectionHeader index="06" label="Research" title={research.title} inverse />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-snug">{research.overview}</p>
            <p className="mt-6 border-l-2 border-accent pl-4 text-sm text-paper/70">{research.disclaimer}</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <h3 className="eyebrow !text-paper/60">Research status</h3>
            <ul className="mt-4 divide-y divide-paper/15 border-y border-paper/15">
              {research.stages.map((s) => (
                <li key={s.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3">
                  <span>
                    {s.label}
                    <span className="block text-sm text-paper/60">{s.note}</span>
                  </span>
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                    <span className={`h-2.5 w-2.5 rounded-full ${stageDot[s.stage]}`} aria-hidden />
                    {stageLabel[s.stage]}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-14 border-t border-paper/15 pt-14 md:grid-cols-2 lg:grid-cols-3">
          <Block title="Research objectives"><List items={research.objectives} /></Block>
          <Block title="Research questions"><List items={research.questions} /></Block>
          <Block title="Evaluation approach"><List items={research.approach} /></Block>

          <Block title="Relevant datasets">
            <ul className="space-y-5">
              {research.datasets.map((d) => (
                <li key={d.name}>
                  <a href={d.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-display text-2xl text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-accent">
                    {d.name} <ArrowUpRight size={16} aria-hidden />
                  </a>
                  <p className="mt-1 text-sm">{d.note}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Failure analysis">
            <ul className="flex flex-wrap gap-2">
              {research.failureClasses.map((f) => (
                <li key={f} className="border border-paper/25 px-3 py-1 font-mono text-xs">{f}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-paper/60">{research.failureNote}</p>
          </Block>

          <Block title="Future directions"><List items={research.future} /></Block>
        </div>
      </div>
    </section>
  );
}
