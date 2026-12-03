import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, VolumeX } from 'lucide-react';
import OpeningExperience from './components/OpeningExperience';
import HeroSection from './components/HeroSection';
import CoupleSection from './components/CoupleSection';
import EventTimeline from './components/EventTimeline';
import CountdownClock from './components/CountdownClock';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';
import FloatingPetals from './components/FloatingPetals';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [gateDone, setGateDone] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const hasAutoStartedRef = useRef(false);

  const handleOpen = () => {
    setOpened(true);
    setIsMuted(false);
  };

  // Start slow, smooth auto-scroll automatically once the gate finishes opening
  useEffect(() => {
    if (!gateDone || hasAutoStartedRef.current) return;
    hasAutoStartedRef.current = true;
    const timer = setTimeout(() => {
      setIsAutoScrolling(true);
    }, 650);
    return () => clearTimeout(timer);
  }, [gateDone]);

  // Super smooth, slow requestAnimationFrame auto-scroll from top to footer
  useEffect(() => {
    if (!isAutoScrolling) return;

    let rafId = null;
    let lastTime = performance.now();
    let virtualY = window.scrollY;
    const SPEED_PX_PER_SEC = 100;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (virtualY >= maxScroll - 1) {
        window.scrollTo({ top: maxScroll, behavior: 'instant' });
        setIsAutoScrolling(false);
        return;
      }

      virtualY = Math.min(maxScroll, virtualY + SPEED_PX_PER_SEC * dt);
      window.scrollTo({ top: virtualY, behavior: 'instant' });
      rafId = requestAnimationFrame(step);
    };

    const handleManualScroll = (e) => {
      if (e.target instanceof Element && e.target.closest('[data-floating-controls]')) {
        return;
      }
      setIsAutoScrolling(false);
    };

    rafId = requestAnimationFrame(step);
    window.addEventListener('wheel', handleManualScroll, { passive: true });
    window.addEventListener('touchmove', handleManualScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleManualScroll);
      window.removeEventListener('touchmove', handleManualScroll);
    };
  }, [isAutoScrolling]);

  const handleToggleAutoScroll = () => {
    if (!isAutoScrolling) {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (window.scrollY >= maxScroll - 12) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      setIsAutoScrolling(true);
    } else {
      setIsAutoScrolling(false);
    }
  };

  return (
    <div className="min-h-dvh">
      <main className="relative mx-auto min-h-dvh w-full max-w-[600px] overflow-x-clip bg-paper shadow-[0_0_60px_rgba(60,45,25,0.12)]">
        <MusicPlayer isMuted={isMuted} />
        <AnimatePresence>
          {!gateDone && <OpeningExperience key="gate" onOpen={handleOpen} onDone={() => setGateDone(true)} />}
        </AnimatePresence>

        {opened && (
          <>
            <FloatingPetals />
            <HeroSection />
            <EventTimeline />
            <CountdownClock />
            <CoupleSection />
            <Footer />

            <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center">
              <div
                data-floating-controls="true"
                className="flex w-full max-w-[540px] items-center justify-end gap-2.5 px-5"
              >
                <button
                  type="button"
                  onClick={handleToggleAutoScroll}
                  aria-label={isAutoScrolling ? 'Pause auto scroll' : 'Start auto scroll'}
                  className="pointer-events-auto inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-paper/90 px-4 text-[11px] font-medium tracking-[0.18em] text-ink uppercase shadow-[0_6px_20px_rgba(60,45,25,0.12)] backdrop-blur transition-transform active:scale-95"
                >
                  {isAutoScrolling ? (
                    <>
                      <Pause className="size-3.5 fill-current text-gold" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="size-3.5 fill-current text-gold" />
                      <span>Auto Scroll</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Play music' : 'Mute music'}
                  className="pointer-events-auto flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-paper/90 text-gold shadow-[0_6px_20px_rgba(60,45,25,0.12)] backdrop-blur transition-transform active:scale-95"
                >
                  {isMuted ? <VolumeX className="size-4" /> : <Music className="size-4" />}
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
