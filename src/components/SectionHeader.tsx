import Reveal from './Reveal';

interface Props {
  index: string;
  label: string;
  title: string;
  /** Tone for dark sections. */
  inverse?: boolean;
}

export default function SectionHeader({ index, label, title, inverse }: Props) {
  return (
    <Reveal className="mb-14 lg:mb-20">
      <p className={`eyebrow flex items-center gap-3 ${inverse ? '!text-paper/60' : ''}`}>
        <span className={inverse ? 'text-accent' : 'text-accent-ink'}>{index}</span>
        <span className={`h-px w-10 ${inverse ? 'bg-paper/30' : 'bg-ink/30'}`} aria-hidden />
        {label}
      </p>
      <h2 className="display mt-5 max-w-[20ch] text-[clamp(2.1rem,5.2vw,4.5rem)]">{title}</h2>
    </Reveal>
  );
}
