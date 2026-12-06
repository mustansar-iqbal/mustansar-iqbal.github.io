import { philosophy } from '../data/profile';
import Reveal from './Reveal';

export default function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="py-24 lg:py-36">
      <div className="wrap">
        <h2 id="philosophy-title" className="eyebrow mb-10">
          <span className="text-accent-ink" aria-hidden>08 &nbsp;/&nbsp;</span> Professional philosophy
        </h2>
        <ol>
          {philosophy.map((p, i) => (
            <li key={p.title}>
              <Reveal className="group grid items-baseline gap-3 border-t border-ink py-8 lg:grid-cols-12 lg:gap-8 lg:py-12">
                <span className="font-mono text-sm text-mute lg:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display text-[clamp(2rem,6vw,5.5rem)] leading-[0.98] transition-colors group-hover:text-accent-ink lg:col-span-7">
                  {p.title}
                </h3>
                <p className="max-w-sm text-ink-2 lg:col-span-4">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="border-t border-ink" />
      </div>
    </section>
  );
}
