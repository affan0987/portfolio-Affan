import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import { content } from '../content';

interface FloatingNavProps {
  onProofClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onBriefClick: () => void;
}

export function FloatingNav({ onProofClick, onBriefClick }: FloatingNavProps) {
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

        <a
          href="#proof"
          onClick={onProofClick}
          className="px-2 py-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:opacity-80"
          style={{ color: 'var(--muted)' }}
        >
          {content.nav.proofLabel}
        </a>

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

        <button
          type="button"
          onClick={onBriefClick}
          aria-label={content.nav.briefButtonFull}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors"
          style={{ backgroundColor: 'var(--blue)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--blue-bright)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--blue)';
          }}
        >
          <span>{content.nav.briefButtonShort}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
