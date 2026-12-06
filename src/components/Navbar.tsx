import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { nav, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = nav.flatMap((n) => [n.id, ...(n.includes ?? [])]);

export default function Navbar() {
  const current = useActiveSection(sectionIds);
  const active = nav.find((n) => n.id === current || n.includes?.includes(current))?.id;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const resume = profile.links.resume;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display text-lg tracking-tight" aria-label="Mustansar Iqbal — back to top">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'true' : undefined}
              className={`relative px-3 py-2 text-sm transition-colors hover:text-ink ${active === n.id ? 'text-ink' : 'text-mute'}`}
            >
              {n.label}
              {active === n.id && (
                <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-px bg-accent-ink" />
              )}
            </a>
          ))}
          {resume && (
            <a href={resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost ml-4 !min-h-0 !px-4 !py-1.5 text-sm">
              Resume
            </a>
          )}
        </nav>

        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="wrap fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-paper pb-10 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="divide-y divide-line border-b border-line">
              {nav.map((n, i) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-4 font-display text-4xl tracking-tight"
                    aria-current={active === n.id ? 'true' : undefined}
                  >
                    <span className="eyebrow w-6">{String(i + 1).padStart(2, '0')}</span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            {resume && (
              <a href={resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 w-full justify-center">
                Resume / CV
              </a>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
