import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingNav } from './components/FloatingNav';
import { Hero } from './components/Hero';
import { CaseFilesSection } from './components/CaseFilesSection';
import { BriefOverlay } from './components/BriefOverlay';
import { RestOfPage } from './components/RestOfPage';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const [isBriefOpen, setIsBriefOpen] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToElementById = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24 });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  };

  const handleProofClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToElementById('proof');
  };

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleOpenBrief = useCallback((triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current =
      triggerEl ?? (document.activeElement as HTMLElement | null);
    setIsBriefOpen(true);
  }, []);

  const handleCloseBrief = useCallback(() => {
    setIsBriefOpen(false);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleStopLenis = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const handleStartLenis = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)' }}>
      <ScrollProgress />
      <FloatingNav
        onProofClick={handleProofClick}
        onBriefClick={() => handleOpenBrief()}
      />

      <main>
        <Hero
          onProofClick={handleProofClick}
          onBriefClick={() => handleOpenBrief()}
          briefNotice={null}
        />

        <CaseFilesSection onScrollToCase={scrollToElementById} />

        <RestOfPage
          onOpenBrief={handleOpenBrief}
          onScrollToTop={handleScrollToTop}
        />
      </main>

      <BriefOverlay
        isOpen={isBriefOpen}
        onClose={handleCloseBrief}
        onStopLenis={handleStopLenis}
        onStartLenis={handleStartLenis}
      />
    </div>
  );
}

export default App;
