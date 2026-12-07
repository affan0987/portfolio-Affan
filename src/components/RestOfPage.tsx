import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUp, ArrowUpRight, FileText, Linkedin, Mail } from 'lucide-react';
import { content } from '../content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RestOfPageProps {
  onOpenBrief: (triggerEl?: HTMLElement | null) => void;
  onScrollToTop: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function RestOfPage({ onOpenBrief, onScrollToTop }: RestOfPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const hasEmail = Boolean(content.contact.email.trim());
  const hasLinkedin = Boolean(content.contact.linkedin.trim());
  const hasResume = Boolean(content.contact.resume.trim());
  const hasAnyContact = hasEmail || hasLinkedin || hasResume;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          normalMotion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set('.stat-card, .process-node, .also-item', {
              clearProps: 'transform,opacity,visibility',
            });
            return;
          }

          gsap.from('.stat-card', {
            y: 16,
            autoAlpha: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.stats-band',
              start: 'top 82%',
              once: true,
            },
          });

          gsap.from('.process-node', {
            y: 16,
            autoAlpha: 0,
            duration: 0.5,
            stagger: 0.14,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.process-row',
              start: 'top 82%',
              once: true,
            },
          });

          gsap.from('.also-item', {
            y: 12,
            autoAlpha: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.also-band',
              start: 'top 86%',
              once: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* Stats Band (--sage-deep) */}
      <section
        aria-labelledby="stats-band-heading"
        className="stats-band px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
        style={{
          backgroundColor: 'var(--sage-deep)',
          color: 'var(--text)',
        }}
      >
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em]">
            {content.sectionsMeta.statsEyebrow}
          </p>
          <h2
            id="stats-band-heading"
            className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            {content.sectionsMeta.statsHeading}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.statsBand.map((stat) => (
              <div
                key={stat.value}
                className="stat-card rounded-2xl p-5"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.28)',
                  border: '1px solid rgba(10, 10, 10, 0.14)',
                }}
              >
                <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Three-Node Process Row */}
      <section
        aria-labelledby="process-row-heading"
        className="process-row px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
        style={{
          backgroundColor: 'var(--bg)',
          borderTop: '1px solid var(--card-border)',
        }}
      >
        <div className="mx-auto w-full max-w-6xl">
          <p
            className="text-xs font-medium uppercase tracking-[0.2em]"
            style={{ color: 'var(--muted)' }}
          >
            {content.sectionsMeta.processEyebrow}
          </p>
          <h2
            id="process-row-heading"
            className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text)' }}
          >
            {content.sectionsMeta.processHeading}
          </h2>

          <div className="relative mt-10">
            {/* Desktop horizontal connector line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-9 hidden h-px md:block"
              style={{ backgroundColor: 'var(--card-border)' }}
            />

            {/* Mobile vertical connector line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-7 top-8 w-px md:hidden"
              style={{ backgroundColor: 'var(--card-border)' }}
            />

            <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
              {content.processRow.map((step, index) => (
                <li
                  key={step}
                  className="process-node relative flex items-start gap-4 rounded-2xl p-5 md:flex-col md:gap-4"
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--card-border)',
                  }}
                >
                  <span
                    className="font-display relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--blue)' }}
                  >
                    0{index + 1}
                  </span>
                  <p
                    className="font-display text-lg font-bold leading-snug sm:text-xl"
                    style={{ color: 'var(--text)' }}
                  >
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* "Also" Line */}
      <section
        aria-labelledby="also-heading"
        className="also-band px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
        style={{
          backgroundColor: 'var(--bg-light)',
          borderTop: '1px solid var(--card-border)',
        }}
      >
        <div className="mx-auto w-full max-w-6xl">
          <h2
            id="also-heading"
            className="text-xs font-medium uppercase tracking-[0.2em]"
            style={{ color: 'var(--muted)' }}
          >
            {content.sectionsMeta.alsoEyebrow}
          </h2>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.sectionsMeta.alsoItems.map((item) => (
              <div
                key={item.label}
                className="also-item rounded-2xl p-4"
                style={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--card-border)',
                }}
              >
                <dt
                  className="font-display text-sm font-bold"
                  style={{ color: 'var(--text)' }}
                >
                  {item.label}
                </dt>
                <dd
                  className="mt-1.5 text-sm leading-relaxed"
                  style={{ color: 'var(--muted)' }}
                >
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing "Want to talk?" Section / Dark Footer (--dark) */}
      <footer
        aria-labelledby="closing-cta-heading"
        className="px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12"
        style={{ backgroundColor: 'var(--dark)' }}
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="text-xs font-medium uppercase tracking-[0.2em]"
              style={{ color: '#B8C0C8' }}
            >
              {content.sectionsMeta.closingEyebrow}
            </p>

            <h2
              id="closing-cta-heading"
              className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
            >
              {content.contact.closingTitle}
            </h2>

            <p
              className="mt-4 max-w-[44ch] text-base leading-relaxed"
              style={{ color: '#D0D6DC' }}
            >
              {content.sectionsMeta.closingSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={(e) => onOpenBrief(e.currentTarget)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white transition-colors sm:text-base"
                style={{ backgroundColor: 'var(--blue-bright)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--blue)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--blue-bright)';
                }}
              >
                <span>{content.briefOverlay.triggerLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {hasEmail && (
                <a
                  href={`mailto:${content.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-white transition-colors"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                  }}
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
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-white transition-colors"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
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
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-white transition-colors"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                  }}
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              )}
            </div>

            {!hasAnyContact && (
              <div className="mt-6">
                <a
                  href="#top"
                  onClick={onScrollToTop}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] transition-opacity hover:opacity-80"
                  style={{ color: '#B8C0C8' }}
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{content.sectionsMeta.backToTopLabel}</span>
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <figure
              className="mx-auto max-w-[340px] overflow-hidden rounded-3xl"
              style={{
                backgroundColor: 'var(--dark-card)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <img
                src={content.images.secondPhoto.src}
                alt={content.images.secondPhoto.alt}
                loading="lazy"
                decoding="async"
                onLoad={() => ScrollTrigger.refresh()}
                className="block aspect-[4/5] w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </footer>
    </div>
  );
}
