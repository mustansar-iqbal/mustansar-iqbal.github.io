import { about } from '../data/profile';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 lg:py-36">
      <div className="wrap">
        <SectionHeader index="01" label="About" title={about.heading} />
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-6 text-lg text-ink-2 lg:col-span-6 lg:col-start-1">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <blockquote className="border-l-2 border-accent pl-6 lg:sticky lg:top-28">
              <p className="display text-[clamp(1.5rem,2.6vw,2.25rem)] italic leading-snug">{about.pullQuote}</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
