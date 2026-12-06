import { ArrowUpRight } from 'lucide-react';
import { contact, profile } from '../data/profile';
import ContactLink, { hrefFor } from './ContactLink';
import Reveal from './Reveal';

export default function Contact() {
  // Primary CTA: email when supplied, otherwise GitHub (the only confirmed channel).
  const email = hrefFor('email');
  const cta = email ? { href: email, label: 'Send an email' } : { href: profile.links.github, label: 'Reach out on GitHub' };

  return (
    <section id="contact" className="border-t border-line bg-paper-2/60 py-24 lg:py-36">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent-ink">09</span>
            <span className="h-px w-10 bg-ink/30" aria-hidden />
            Contact
          </p>
          <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.6rem,7.5vw,7rem)] leading-[0.95]">{contact.heading}</h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6" delay={0.05}>
            <p className="max-w-lg text-lg text-ink-2">{contact.body}</p>
            <a
              href={cta.href}
              {...(email ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              className="btn btn-primary mt-8"
            >
              {cta.label} <ArrowUpRight size={16} aria-hidden />
            </a>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
            <ul className="divide-y divide-line border-y border-line">
              {(['email', 'linkedin', 'github'] as const).map((k) => (
                <li key={k} className="flex items-center justify-between gap-4 py-4">
                  <span className="eyebrow">{k}</span>
                  <ContactLink kind={k} className="font-display text-xl underline decoration-line underline-offset-4 hover:decoration-accent-ink">
                    {k === 'github' ? profile.links.github.split('/').pop() : undefined}
                  </ContactLink>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="eyebrow">location</span>
                <span className="font-display text-xl">{profile.location}</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
