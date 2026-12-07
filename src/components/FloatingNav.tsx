import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import { content } from '../content';

interface FloatingNavProps {
  onProofClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function FloatingNav({ onProofClick }: FloatingNavProps) {
  const hasLinkedin = Boolean(content.contact.linkedin.trim());
  const hasEmail = Boolean(content.contact.email.trim());

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-2 sm:gap-5 rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5 shadow-sm backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(239, 239, 239, 0.88)',
          border: '1px solid var(--card-border)',
        }}
      >
        <a
          href="#top"
          className="font-display flex items-center gap-2 px-1.5 text-sm font-bold tracking-tight"
          style={{ color: 'var(--text)' }}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: 'var(--blue)' }}
          />
          <span>{content.nav.brand}</span>
        </a>

        <span
          aria-hidden="true"
          className="h-4 w-px"
          style={{ backgroundColor: 'var(--card-border)' }}
        />

        {hasLinkedin && (
          <a
            href={content.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full p-1.5 transition-colors hover:opacity-80"
            style={{ color: 'var(--muted)' }}
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        )}

        {hasEmail && (
          <a
            href={`mailto:${content.contact.email}`}
            aria-label="Email"
            className="rounded-full p-1.5 transition-colors hover:opacity-80"
            style={{ color: 'var(--muted)' }}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        )}

        <a
          href="#proof"
          onClick={onProofClick}
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors"
          style={{ backgroundColor: 'var(--blue)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--blue-bright)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--blue)';
          }}
        >
          <span>{content.nav.proofLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
