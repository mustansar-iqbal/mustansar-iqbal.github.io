import { about } from '../data/profile';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="01" label="About" title={about.heading} />
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-6 text-[1.05rem] text-ink-2 lg:col-span-7 lg:col-start-1 [&>p:not(:first-child)]:max-w-[62ch]">
            <p className="display text-[clamp(1.6rem,2.8vw,2.4rem)] border-b border-line pb-8 leading-[1.15] text-ink">{about.lede}</p>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <blockquote className="border-l-2 border-accent bg-paper-2 p-7 sm:p-9 lg:sticky lg:top-28">
              <p className="display text-[clamp(1.25rem,1.9vw,1.7rem)] italic leading-snug">{about.pullQuote}</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
