import type { ReactNode } from 'react';
import { profile } from '../data/profile';

type Kind = 'github' | 'linkedin' | 'email';

const labels: Record<Kind, string> = { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email' };

/** Resolves a profile link; returns null when not yet supplied. */
export function hrefFor(kind: Kind): string | null {
  const v = profile.links[kind];
  if (!v) return null;
  return kind === 'email' ? `mailto:${v}` : v;
}

interface Props {
  kind: Kind;
  className?: string;
  children?: ReactNode;
}

/**
 * Real link when supplied; otherwise an honest, non-interactive placeholder
 * (no dead `href="#"` anchors).
 */
export default function ContactLink({ kind, className = '', children }: Props) {
  const href = hrefFor(kind);
  const label = children ?? labels[kind];
  if (!href) {
    return (
      <span className={`${className} cursor-not-allowed text-mute`} title={`${labels[kind]} to be added`}>
        {label}
        <span className="ml-2 font-mono text-[0.65rem] uppercase tracking-widest">(add)</span>
      </span>
    );
  }
  const external = kind !== 'email';
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {label}
    </a>
  );
}
