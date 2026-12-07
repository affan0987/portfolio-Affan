import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const bar = barRef.current;
    if (!bar) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        normalMotion: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const reduceMotion = context.conditions?.reduceMotion ?? false;

        if (reduceMotion) {
          const updateDirect = () => {
            const maxScroll =
              document.documentElement.scrollHeight - window.innerHeight;
            const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
            bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
          };

          updateDirect();
          window.addEventListener('scroll', updateDirect, { passive: true });
          window.addEventListener('resize', updateDirect, { passive: true });

          return () => {
            window.removeEventListener('scroll', updateDirect);
            window.removeEventListener('resize', updateDirect);
          };
        }

        gsap.set(bar, { scaleX: 0 });
        gsap.to(bar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }
    );

    return () => mm.revert();
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        className="scroll-progress-bar h-full w-full"
        style={{ backgroundColor: 'var(--blue)', transform: 'scaleX(0)' }}
      />
    </div>
  );
}
