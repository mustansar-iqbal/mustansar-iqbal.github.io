import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import ContactLink from './ContactLink';

export default function Footer() {
  return (
    <footer className="border-t border-ink py-10">
      <div className="wrap flex flex-col gap-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p>&copy; {profile.name}</p>
          <p className="mt-1 max-w-xs text-xs text-mute">{profile.tagline}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer links">
          {(['github', 'linkedin', 'email'] as const).map((k) => (
            <li key={k}>
              <ContactLink kind={k} className="underline decoration-line underline-offset-4 hover:decoration-accent-ink" />
            </li>
          ))}
        </ul>
        <a href="#home" className="inline-flex items-center gap-2 hover:text-accent-ink">
          Back to top <ArrowUp size={16} aria-hidden />
        </a>
      </div>
    </footer>
  );
}
