import { expertise } from '../data/expertise';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/** One surface per area keeps the four visually distinct without badges or icons. */
const tones: Record<string, { box: string; sub: string; rule: string }> = {
  ai: { box: 'bg-ink text-paper lg:col-span-7', sub: 'text-paper/70', rule: 'border-paper/20' },
  software: { box: 'bg-paper-2 lg:col-span-5', sub: 'text-ink-2', rule: 'border-ink/15' },
  quality: { box: 'border border-ink lg:col-span-5', sub: 'text-ink-2', rule: 'border-ink/15' },
  research: { box: 'bg-accent text-ink lg:col-span-7', sub: 'text-ink/80', rule: 'border-ink/25' },
};

export default function Expertise() {
  return (
    <section id="expertise" className="border-t border-line py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="02" label="Areas of expertise" title="Four disciplines, one engineering mindset." />
        <div className="grid gap-4 lg:grid-cols-12">
          {expertise.map((a, i) => {
            const t = tones[a.id];
            return (
              <Reveal key={a.id} delay={(i % 2) * 0.08} className={`flex flex-col p-7 sm:p-9 ${t.box}`}>
                <span className="font-mono text-xs opacity-60">{String.fromCharCode(65 + i)} /</span>
                <h3 className="display mt-6 max-w-[16ch] text-[clamp(1.6rem,2.6vw,2.4rem)]">{a.title}</h3>
                <p className={`mt-4 max-w-md text-[0.95rem] ${t.sub}`}>{a.blurb}</p>
                <ul className={`mt-8 grid gap-x-8 border-t pt-5 text-[0.95rem] sm:grid-cols-2 ${t.rule}`}>
                  {a.items.map((item) => (
                    <li key={item} className="flex gap-2 py-1.5">
                      <span aria-hidden className="opacity-50">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
