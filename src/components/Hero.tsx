import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, FileText, Linkedin, Mail, MapPin } from 'lucide-react';
import { content } from '../content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroProps {
  onProofClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onBriefClick: () => void;
  briefNotice: string | null;
}

function splitNameParts(fullName: string): { prefix: string; lastWord: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { prefix: '', lastWord: fullName.trim() };
  }
  return {
    prefix: parts.slice(0, -1).join(' '),
    lastWord: parts[parts.length - 1],
  };
}

export function Hero({ onProofClick, onBriefClick, briefNotice }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { prefix, lastWord } = splitNameParts(content.person.fullName);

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
            gsap.set('.hero-reveal', { clearProps: 'transform,opacity,visibility' });
            gsap.set('.hero-portrait-stage', { clearProps: 'transform,opacity,visibility' });
            return;
          }

          gsap.from('.hero-reveal', {
            y: 18,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
          });

          gsap.from('.hero-portrait-stage', {
            y: 22,
            autoAlpha: 0,
            duration: 0.85,
            delay: 0.15,
            ease: 'power2.out',
            clearProps: 'transform',
          });
        }
      );

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pb-24"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <p
            className="hero-reveal text-sm font-medium sm:text-base"
            style={{ color: 'var(--muted)' }}
          >
            {content.person.greeting}
          </p>

          <h1
            className="hero-reveal font-display mt-3 text-[clamp(2.65rem,7.2vw,5.25rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            {prefix ? (
              <>
                <span>{prefix} </span>
                <span style={{ color: 'var(--blue-bright)' }}>{lastWord}</span>
              </>
            ) : (
              <span style={{ color: 'var(--blue-bright)' }}>{lastWord}</span>
            )}
          </h1>

          <p
            className="hero-reveal mt-4 text-xs font-medium uppercase tracking-[0.2em] sm:text-sm"
            style={{ color: 'var(--muted)' }}
          >
            {content.person.roleSubtitle}
          </p>

          <p
            className="hero-reveal mt-7 max-w-[32ch] text-xl font-medium leading-snug sm:text-2xl lg:text-[1.75rem]"
            style={{ color: 'var(--text)' }}
          >
            {content.hero.hookLine}
          </p>

          <p
            className="hero-reveal mt-4 max-w-[46ch] text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--muted)' }}
          >
            {content.hero.teaserLine}
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#proof"
              onClick={onProofClick}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors sm:text-base"
              style={{ backgroundColor: 'var(--blue)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--blue-bright)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--blue)';
              }}
            >
              <span>{content.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onBriefClick}
              className="cursor-pointer text-left text-sm font-medium underline underline-offset-4 transition-colors sm:text-base"
              style={{
                color: 'var(--text)',
                textDecorationColor: 'var(--blue)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--blue-bright)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text)';
              }}
            >
              {content.hero.secondaryCta}
            </button>
          </div>

          {briefNotice && (
            <p
              role="status"
              aria-live="polite"
              className="mt-4 inline-block rounded-lg px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--card-border)',
                color: 'var(--muted)',
              }}
            >
              {briefNotice}
            </p>
          )}

          {hasAnyContact && (
            <div className="hero-reveal mt-7 flex flex-wrap items-center gap-3">
              {hasLinkedin && (
                <a
                  href={content.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text)',
                  }}
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}

              {hasEmail && (
                <a
                  href={`mailto:${content.contact.email}`}
                  aria-label="Send email"
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text)',
                  }}
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                </a>
              )}

              {hasResume && (
                <a
                  href={content.contact.resume}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View resume PDF"
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text)',
                  }}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Portrait Stage */}
        <div className="hero-portrait-stage relative flex items-center justify-center lg:col-span-5">
          <div className="relative flex w-full max-w-[400px] items-center justify-center sm:max-w-[430px]">
            {/* Outer thin ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute aspect-square w-[92%] rounded-full"
              style={{
                border: '1px solid rgba(10, 10, 10, 0.14)',
              }}
            />

            {/* Sage-light circle backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute aspect-square w-[82%] rounded-full"
              style={{
                backgroundColor: 'var(--sage-light)',
              }}
            />

            {/* Cutout portrait */}
            <div className="relative z-10 w-[84%] pt-4">
              <img
                src={content.images.heroPortrait.src}
                alt={content.images.heroPortrait.alt}
                loading="eager"
                decoding="async"
                onLoad={() => ScrollTrigger.refresh()}
                className="mx-auto block h-auto w-full select-none object-contain drop-shadow-[0_18px_28px_rgba(10,10,10,0.12)]"
              />
            </div>

            {/* Compact "Based in Hyderabad" card */}
            <div
              className="absolute bottom-3 left-2 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-sm sm:bottom-5 sm:left-0"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--card-border)',
              }}
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{
                  backgroundColor: 'rgba(32, 78, 198, 0.1)',
                  color: 'var(--blue)',
                }}
              >
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span
                className="text-xs font-medium sm:text-sm"
                style={{ color: 'var(--text)' }}
              >
                {content.person.basedIn}
              </span>
            </div>

            {/* Vertical side tagline on md+ */}
            <p
              className="vertical-tagline pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 text-[11px] font-medium uppercase tracking-[0.22em] md:block lg:-right-5"
              style={{ color: 'var(--muted)' }}
            >
              {content.person.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile tagline below stage (prevents horizontal overflow at 375px) */}
      <p
        className="mt-6 text-center text-[11px] font-medium uppercase tracking-[0.22em] md:hidden"
        style={{ color: 'var(--muted)' }}
      >
        {content.person.tagline}
      </p>
    </section>
  );
}
