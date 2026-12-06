import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import Reveal from './Reveal';

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Reveal>
      <article className="group grid gap-10 border-t border-ink py-12 transition-colors duration-300 hover:bg-paper-2/60 lg:grid-cols-12 lg:gap-12 lg:px-6 lg:py-16">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="font-mono text-sm text-mute transition-colors group-hover:text-accent-ink">{p.index}</span>
            <p className="eyebrow mt-4">{p.category}</p>
            <h3 className="display mt-3 text-[clamp(1.8rem,3vw,2.75rem)]">{p.name}</h3>
            {p.context && <p className="mt-3 text-sm text-ink-2">{p.context}</p>}
            <p className="mt-6 flex items-start gap-2 text-sm">
              <span className="mt-[0.45rem] h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
              <span>
                <strong className="font-medium">{p.status.label}.</strong>{' '}
                <span className="text-ink-2">{p.status.note}</span>
              </span>
            </p>
          </div>
        </header>

        <div className="space-y-10 lg:col-span-8">
          <p className="display text-[clamp(1.3rem,2vw,1.75rem)] leading-snug">{p.summary}</p>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h4 className="eyebrow">Problem</h4>
              <p className="mt-3 text-ink-2">{p.problem}</p>
            </div>
            <div>
              <h4 className="eyebrow">My contribution</h4>
              <p className="mt-3 text-ink-2">{p.contribution}</p>
            </div>
          </div>

          <div>
            <h4 className="eyebrow">Technical approach</h4>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {p.approach.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-x-2 py-3.5 sm:grid-cols-[2.25rem_14rem_1fr]">
                  <span className="font-mono text-xs leading-7 text-mute">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-medium">{s.title}</span>
                  <span className="col-start-2 text-[0.95rem] text-ink-2 sm:col-start-3">{s.body}</span>
                </li>
              ))}
            </ol>
          </div>

          {p.principle && (
            <blockquote className="border-l-2 border-accent pl-5">
              <p className="display text-xl italic leading-snug">&ldquo;{p.principle}&rdquo;</p>
            </blockquote>
          )}

          <div>
            <h4 className="eyebrow">Stack</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
          </div>

          {p.notice && <p className="text-sm text-mute">{p.notice}</p>}

          {p.links.length > 0 && (
            <ul className="flex flex-wrap gap-4">
              {p.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                    {l.label} <ArrowUpRight size={14} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </Reveal>
  );
}
