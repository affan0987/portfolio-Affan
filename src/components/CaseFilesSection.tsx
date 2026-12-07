import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { content } from '../content';
import { CaseSceneCard, SealedOverviewCard } from './CaseSceneCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CaseFilesSectionProps {
  onScrollToCase: (id: string) => void;
}

function formatAnimatedMetric(metricValue: string, progress: number): string {
  if (progress >= 1) return metricValue;

  if (metricValue === '10 to 8 min') {
    const endVal = Math.round(10 - 2 * progress);
    return `10 to ${endVal} min`;
  }

  if (metricValue === '551') {
    return String(Math.round(551 * progress));
  }

  if (metricValue === '10 to 4 to 1') {
    const a = Math.round(10 * progress);
    const b = Math.round(4 * progress);
    const c = Math.round(1 * progress);
    return `${a} to ${b} to ${c}`;
  }

  return metricValue;
}

export function CaseFilesSection({ onScrollToCase }: CaseFilesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({});

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          normalMotion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduceMotion = context.conditions?.reduceMotion ?? false;

          if (reduceMotion) {
            const allUnlocked: Record<string, boolean> = {};
            for (const c of content.cases) {
              allUnlocked[c.id] = true;
            }
            setUnlockedIds(allUnlocked);

            gsap.set('.case-redact-bar', { autoAlpha: 0, scaleX: 0 });
            gsap.set('.case-step, .case-footer', {
              clearProps: 'transform,opacity,visibility',
            });
            gsap.set('.case-photo-col-a, .case-photo-col-b', {
              clearProps: 'transform',
            });

            content.cases.forEach((caseItem) => {
              const metricEl = sectionRef.current?.querySelector<HTMLElement>(
                `[data-metric-display="${caseItem.id}"]`
              );
              if (metricEl) {
                metricEl.textContent = caseItem.metricValue;
              }
            });

            return;
          }

          // Normal motion: start with all sealed; unlock each scene in top-to-bottom order
          content.cases.forEach((caseItem) => {
            const sceneEl = sectionRef.current?.querySelector<HTMLElement>(
              `[data-case-scene="${caseItem.id}"]`
            );
            if (!sceneEl) return;

            const redactBars = sceneEl.querySelectorAll('.case-redact-bar');
            const steps = sceneEl.querySelectorAll('.case-step');
            const footerEls = sceneEl.querySelectorAll('.case-footer');
            const metricEl = sceneEl.querySelector<HTMLElement>(
              `[data-metric-display="${caseItem.id}"]`
            );

            gsap.set(steps, { autoAlpha: 0, y: 16 });
            gsap.set(footerEls, { autoAlpha: 0, y: 12 });

            const counter = { p: 0 };

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: sceneEl,
                start: 'top 78%',
                once: true,
                onEnter: () => {
                  setUnlockedIds((prev) =>
                    prev[caseItem.id] ? prev : { ...prev, [caseItem.id]: true }
                  );
                },
              },
            });

            tl.to(redactBars, {
              scaleX: 0,
              autoAlpha: 0,
              duration: 0.45,
              ease: 'power2.out',
              stagger: 0.06,
            });

            if (metricEl) {
              tl.to(
                counter,
                {
                  p: 1,
                  duration: 0.8,
                  ease: 'power2.out',
                  onUpdate: () => {
                    metricEl.textContent = formatAnimatedMetric(
                      caseItem.metricValue,
                      counter.p
                    );
                  },
                  onComplete: () => {
                    metricEl.textContent = caseItem.metricValue;
                  },
                },
                '<0.08'
              );
            }

            tl.to(
              steps,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.14,
                ease: 'power2.out',
                clearProps: 'transform',
              },
              '-=0.45'
            );

            tl.to(
              footerEls,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.4,
                stagger: 0.08,
                ease: 'power2.out',
                clearProps: 'transform',
              },
              '-=0.2'
            );

            // Light vertical parallax for Case 01 photo columns (vertical only)
            const colA = sceneEl.querySelector('.case-photo-col-a');
            const colB = sceneEl.querySelector('.case-photo-col-b');
            if (colA && colB) {
              gsap.fromTo(
                colA,
                { y: 12 },
                {
                  y: -14,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: sceneEl,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );

              gsap.fromTo(
                colB,
                { y: -10 },
                {
                  y: 16,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: sceneEl,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="proof"
      ref={sectionRef}
      aria-labelledby="case-files-heading"
      className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      style={{
        backgroundColor: 'var(--bg-light)',
        borderTop: '1px solid var(--card-border)',
      }}
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p
            className="text-xs font-medium uppercase tracking-[0.2em]"
            style={{ color: 'var(--muted)' }}
          >
            {content.casesSection.eyebrow}
          </p>
          <h2
            id="case-files-heading"
            className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            {content.casesSection.heading}
          </h2>
        </div>

        {/* Three Sealed Case Cards Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {content.cases.map((caseItem) => (
            <SealedOverviewCard
              key={caseItem.id}
              caseItem={caseItem}
              isUnlocked={Boolean(unlockedIds[caseItem.id])}
              onScrollToCase={onScrollToCase}
            />
          ))}
        </div>

        {/* Full Case Scenes (01 Healthcare, 02 Local Market, 03 Feesly) */}
        <div className="mt-12 space-y-8 sm:mt-16 sm:space-y-12">
          {content.cases.map((caseItem) => (
            <CaseSceneCard
              key={caseItem.id}
              caseItem={caseItem}
              isUnlocked={Boolean(unlockedIds[caseItem.id])}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
