import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  FileText,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import { content } from '../content';

interface BriefOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onStopLenis: () => void;
  onStartLenis: () => void;
}

export function BriefOverlay({
  isOpen,
  onClose,
  onStopLenis,
  onStartLenis,
}: BriefOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(1 / content.briefOverlay.cards.length);

  const hasEmail = Boolean(content.contact.email.trim());
  const hasLinkedin = Boolean(content.contact.linkedin.trim());
  const hasResume = Boolean(content.contact.resume.trim());
  const hasAnyContact = hasEmail || hasLinkedin || hasResume;

  useEffect(() => {
    if (!isOpen) return;

    onStopLenis();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    setActiveIndex(0);
    setScrollProgress(1 / content.briefOverlay.cards.length);

    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0;
    }

    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      onStartLenis();
    };
  }, [isOpen, onClose, onStartLenis, onStopLenis]);

  if (!isOpen) return null;

  const totalCards = content.briefOverlay.cards.length;

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const ratio = maxScroll > 0 ? el.scrollTop / maxScroll : 0;
    const clampedRatio = Math.min(1, Math.max(0, ratio));
    const minFraction = 1 / totalCards;
    setScrollProgress(minFraction + clampedRatio * (1 - minFraction));

    const nearest = Math.round(clampedRatio * (totalCards - 1));
    setActiveIndex(nearest);
  };

  const scrollToCard = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const bounded = Math.max(0, Math.min(totalCards - 1, index));
    const cardNode = el.querySelector<HTMLElement>(`[data-brief-card="${bounded}"]`);
    if (!cardNode) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    cardNode.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-overlay-title"
      className="fixed inset-0 z-50 flex flex-col"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
      }}
    >
      {/* Top progress bar */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full shrink-0"
        style={{ backgroundColor: 'var(--card-border)' }}
      >
        <div
          className="h-full w-full origin-left"
          style={{
            backgroundColor: 'var(--blue)',
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>

      {/* Overlay Top Bar */}
      <div
        className="flex shrink-0 items-center justify-between gap-4 px-5 py-3.5 sm:px-8"
        style={{
          backgroundColor: 'var(--bg-light)',
          borderBottom: '1px solid var(--card-border)',
        }}
      >
        <div className="flex items-center gap-3">
          <h2
            id="brief-overlay-title"
            className="font-display text-sm font-bold tracking-tight sm:text-base"
          >
            {content.briefOverlay.heading}
          </h2>
          <span
            className="rounded-full px-2.5 py-0.5 text-[11px] font-medium tabular-nums"
            style={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--card-border)',
              color: 'var(--muted)',
            }}
          >
            0{activeIndex + 1} / 0{totalCards}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous brief card"
            className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--card-border)',
              color: 'var(--text)',
            }}
          >
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex === totalCards - 1}
            aria-label="Next brief card"
            className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--card-border)',
              color: 'var(--text)',
            }}
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={content.briefOverlay.closeLabel}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-white transition-colors"
            style={{ backgroundColor: 'var(--dark)' }}
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Vertical Scroll-Snap Sequence */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto overscroll-contain snap-y snap-mandatory px-4 py-6 sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 pb-12">
          {content.briefOverlay.cards.map((card, index) => {
            const isXyzCard = Boolean(card.x && card.y && card.z);
            const isDarkCard = card.id === 4; // Feesly paused card

            return (
              <section
                key={card.id}
                data-brief-card={index}
                aria-label={card.label}
                className="flex min-h-[calc(100svh-10.5rem)] snap-center items-center py-2"
              >
                <div
                  className="w-full rounded-3xl p-6 sm:p-9"
                  style={{
                    backgroundColor: isDarkCard
                      ? 'var(--dark-card)'
                      : 'var(--card)',
                    border: isDarkCard
                      ? '1px solid rgba(255, 255, 255, 0.12)'
                      : '1px solid var(--card-border)',
                    color: isDarkCard ? '#F5F5F5' : 'var(--text)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="text-xs font-medium uppercase tracking-[0.2em]"
                      style={{
                        color: isDarkCard ? '#B8C0C8' : 'var(--muted)',
                      }}
                    >
                      {card.label}
                    </span>

                    <span
                      className="text-[11px] font-medium"
                      style={{
                        color: isDarkCard ? '#B8C0C8' : 'var(--muted)',
                      }}
                    >
                      {content.briefOverlay.scrollHint}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-bold tracking-tight sm:text-4xl">
                    {card.title}
                  </h3>

                  {card.summary && (
                    <p
                      className="mt-5 text-lg leading-relaxed sm:text-xl"
                      style={{ color: 'var(--text)' }}
                    >
                      {card.summary}
                    </p>
                  )}

                  {isXyzCard && (
                    <dl className="mt-6 space-y-4">
                      <div
                        className="rounded-2xl p-4"
                        style={{
                          backgroundColor: isDarkCard
                            ? 'rgba(255, 255, 255, 0.05)'
                            : 'var(--bg-light)',
                          border: isDarkCard
                            ? '1px solid rgba(255, 255, 255, 0.08)'
                            : '1px solid var(--card-border)',
                        }}
                      >
                        <dt
                          className="text-[11px] font-medium uppercase tracking-[0.18em]"
                          style={{
                            color: isDarkCard ? '#DCE6FF' : 'var(--blue)',
                          }}
                        >
                          {content.briefOverlay.xyzLabels.x}
                        </dt>
                        <dd className="mt-1.5 text-base font-medium leading-relaxed sm:text-lg">
                          {card.x}
                        </dd>
                      </div>

                      <div
                        className="rounded-2xl p-4"
                        style={{
                          backgroundColor: isDarkCard
                            ? 'rgba(255, 255, 255, 0.05)'
                            : 'var(--bg-light)',
                          border: isDarkCard
                            ? '1px solid rgba(255, 255, 255, 0.08)'
                            : '1px solid var(--card-border)',
                        }}
                      >
                        <dt
                          className="text-[11px] font-medium uppercase tracking-[0.18em]"
                          style={{
                            color: isDarkCard ? '#DCE6FF' : 'var(--blue)',
                          }}
                        >
                          {content.briefOverlay.xyzLabels.y}
                        </dt>
                        <dd className="mt-1.5 text-base font-medium leading-relaxed sm:text-lg">
                          {card.y}
                        </dd>
                      </div>

                      <div
                        className="rounded-2xl p-4"
                        style={{
                          backgroundColor: isDarkCard
                            ? 'rgba(255, 255, 255, 0.05)'
                            : 'var(--bg-light)',
                          border: isDarkCard
                            ? '1px solid rgba(255, 255, 255, 0.08)'
                            : '1px solid var(--card-border)',
                        }}
                      >
                        <dt
                          className="text-[11px] font-medium uppercase tracking-[0.18em]"
                          style={{
                            color: isDarkCard ? '#DCE6FF' : 'var(--blue)',
                          }}
                        >
                          {content.briefOverlay.xyzLabels.z}
                        </dt>
                        <dd className="mt-1.5 text-base font-medium leading-relaxed sm:text-lg">
                          {card.z}
                        </dd>
                      </div>
                    </dl>
                  )}

                  {card.principles && (
                    <div className="mt-6 space-y-5">
                      <ul className="space-y-3">
                        {card.principles.map((item, idx) => (
                          <li
                            key={item}
                            className="flex items-center gap-3 rounded-2xl p-4"
                            style={{
                              backgroundColor: 'var(--bg-light)',
                              border: '1px solid var(--card-border)',
                            }}
                          >
                            <span
                              className="font-display flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                              style={{ backgroundColor: 'var(--blue)' }}
                            >
                              {idx + 1}
                            </span>
                            <span className="text-base font-medium sm:text-lg">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {hasAnyContact && (
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          {hasEmail && (
                            <a
                              href={`mailto:${content.contact.email}`}
                              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white"
                              style={{ backgroundColor: 'var(--blue)' }}
                            >
                              <Mail className="h-4 w-4" aria-hidden="true" />
                              <span>{content.contact.email}</span>
                            </a>
                          )}
                          {hasLinkedin && (
                            <a
                              href={content.contact.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium"
                              style={{
                                backgroundColor: 'var(--bg-light)',
                                border: '1px solid var(--card-border)',
                                color: 'var(--text)',
                              }}
                            >
                              <Linkedin className="h-4 w-4" aria-hidden="true" />
                              <span>LinkedIn</span>
                            </a>
                          )}
                          {hasResume && (
                            <a
                              href={content.contact.resume}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium"
                              style={{
                                backgroundColor: 'var(--bg-light)',
                                border: '1px solid var(--card-border)',
                                color: 'var(--text)',
                              }}
                            >
                              <FileText className="h-4 w-4" aria-hidden="true" />
                              <span>Resume PDF</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
