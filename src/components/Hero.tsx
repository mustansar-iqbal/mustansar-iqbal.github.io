import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import ContactLink from './ContactLink';

/** Illustrative only — conceptual flow, not real output or metrics. */
const trace = [
  { step: '01', name: 'open portal', mode: 'deterministic', mark: 'ok' },
  { step: '02', name: 'authenticate', mode: 'deterministic', mark: 'ok' },
  { step: '03', name: 'submit form', mode: 'timeout', mark: 'fail' },
  { step: '', name: '↳ recover', mode: 'llm-assisted', mark: 'assist' },
  { step: '', name: '↳ validate output', mode: 'repair', mark: 'assist' },
  { step: '04', name: 'capture evidence', mode: 'dom + screenshot', mark: 'ok' },
] as const;

const markStyle = { ok: 'text-paper/50', fail: 'text-accent', assist: 'text-accent' } as const;
const markGlyph = { ok: '✓', fail: '✗', assist: '↻' } as const;

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh flex-col justify-center pb-12 pt-20 lg:pt-24">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-line pb-4">
          <p className="eyebrow">{profile.label}</p>
          <p className="flex items-center gap-2 text-sm text-ink-2">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </p>
        </div>

        <h1 className="display mt-8 text-[clamp(2.9rem,9.5vw,8.25rem)] leading-[0.9]">
          Mustansar
          <br />
          <span className="italic text-accent-ink">Iqbal Hamza</span>
          <span className="text-accent">.</span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="display max-w-[32ch] text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.15]">{profile.headline}</p>
            <p className="mt-6 max-w-xl text-ink-2">{profile.intro}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary">
                Explore My Work <ArrowDown size={16} aria-hidden />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Let&apos;s Connect <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Social links">
              {(['github', 'linkedin', 'email'] as const).map((k) => (
                <li key={k}>
                  <ContactLink kind={k} className="underline decoration-line underline-offset-4 hover:decoration-accent-ink" />
                </li>
              ))}
            </ul>
          </div>

          <figure className="lg:col-span-5">
            <div className="border border-ink bg-ink p-5 font-mono text-[0.78rem] text-paper sm:p-6">
              <div className="mb-4 flex items-center justify-between text-paper/50">
                <span>execution-trace</span>
                <span>deterministic-first</span>
              </div>
              <ol className="space-y-2.5">
                {trace.map((t, i) => (
                  <li
                    key={i}
                    className="trace-row grid grid-cols-[2.4rem_1fr_auto_1rem] items-baseline gap-2"
                    style={{ animationDelay: `${0.5 + i * 0.35}s` }}
                  >
                    <span className="text-paper/40">{t.step}</span>
                    <span className={t.mark === 'ok' ? '' : 'text-accent'}>{t.name}</span>
                    <span className="text-paper/50">{t.mode}</span>
                    <span className={markStyle[t.mark]} aria-hidden>
                      {markGlyph[t.mark]}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <figcaption className="mt-3 text-xs text-mute">
              Illustrative flow: predictable steps run deterministically; intelligence steps in only to recover.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
