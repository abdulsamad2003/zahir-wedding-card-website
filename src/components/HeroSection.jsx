import React, { useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Pause, Play } from 'lucide-react';

function MonogramCrest() {
  return (
    <div
      className="relative flex size-36 items-center justify-center rounded-full shadow-[0_16px_44px_rgba(45,12,18,0.48)] sm:size-44"
      style={{
        background: 'radial-gradient(circle at 35% 30%, #631D27 0%, #48121A 65%, #360C12 100%)',
      }}
    >
      {/* Ornate gold laurel/floral wreath SVG */}
      <svg
        viewBox="0 0 140 140"
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="70" cy="70" r="64" stroke="#C8A05B" strokeOpacity="0.35" strokeWidth="0.75" />
        <circle cx="70" cy="70" r="56" stroke="#C8A05B" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 3" />
        <path
          d="M70 11 C73 16, 77 16, 80 14 C76 19, 73 21, 70 25 C67 21, 64 19, 60 14 C63 16, 67 16, 70 11 Z"
          fill="#D4AF6A"
          fillOpacity="0.9"
        />
        <path
          d="M70 129 C73 124, 77 124, 80 126 C76 121, 73 119, 70 115 C67 119, 64 121, 60 126 C63 124, 67 124, 70 129 Z"
          fill="#D4AF6A"
          fillOpacity="0.9"
        />
        {[
          'M24 70 C24 44, 41 25, 60 20',
          'M24 70 C24 96, 41 115, 60 120',
          'M116 70 C116 44, 99 25, 80 20',
          'M116 70 C116 96, 99 115, 80 120',
        ].map((d, i) => (
          <path key={i} d={d} stroke="#C8A05B" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" />
        ))}
        {[
          [20, 56, -25],
          [24, 42, -45],
          [34, 30, -65],
          [20, 84, 25],
          [24, 98, 45],
          [34, 110, 65],
          [120, 56, 25],
          [116, 42, 45],
          [106, 30, 65],
          [120, 84, -25],
          [116, 98, -45],
          [106, 110, -65],
        ].map(([cx, cy, rot], idx) => (
          <ellipse
            key={idx}
            cx={cx}
            cy={cy}
            rx="2.3"
            ry="4.5"
            transform={`rotate(${rot} ${cx} ${cy})`}
            fill="#D4AF6A"
            fillOpacity="0.75"
          />
        ))}
      </svg>

      {/* Balanced Z&N / K&S Monogram */}
      <div
        className="relative flex flex-col items-center justify-center leading-none text-[#E2C17E] select-none"
        style={{ textShadow: '0 2px 8px rgba(0,0,0,0.45)' }}
      >
        <span className="font-serif text-[22px] font-medium tracking-[0.16em] sm:text-[26px]">
          Z<span className="mx-1 font-script text-[24px] text-[#D4AF6A] sm:text-[28px]">&amp;</span>N
        </span>
        <span className="my-1.5 h-px w-10 bg-[#D4AF6A]/55" />
        <span className="font-serif text-[22px] font-medium tracking-[0.16em] sm:text-[26px]">
          K<span className="mx-1 font-script text-[24px] text-[#D4AF6A] sm:text-[28px]">&amp;</span>S
        </span>
      </div>
    </div>
  );
}

function ScrollRevealChars({ text, start, end, className = '' }) {
  const chars = Array.from(text);
  const len = Math.max(1, chars.length - 1);
  const span = Math.max(0.01, end - start - 0.03);

  return (
    <span className={className}>
      {chars.map((ch, i) => {
        const charStart = start + (i / len) * span;
        return (
          <span
            key={i}
            style={{
              '--s': charStart.toFixed(4),
              opacity: 'clamp(0, calc((var(--p, 0) - var(--s)) / 0.035), 1)',
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}

function UnifiedArchSection() {
  const sectionRef = useRef(null);
  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.55', 'end end'],
  });

  // Map overall 0..1 progress to each stage's local 0..1 letter-reveal progress
  const p1 = useTransform(scrollYProgress, [0, 0.28], [0, 1]);
  const p2 = useTransform(scrollYProgress, [0.36, 0.62], [0, 1]);
  const p3 = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);

  // Stage container opacities (Stage 3 stays visible at the end)
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.04, 0.31, 0.36], [1, 1, 1, 0]);
  const stage2Opacity = useTransform(scrollYProgress, [0.34, 0.38, 0.65, 0.7], [0, 1, 1, 0]);
  const stage3Opacity = useTransform(scrollYProgress, [0.68, 0.72, 1], [0, 1, 1]);

  useMotionValueEvent(p1, 'change', (v) => {
    stage1Ref.current?.style.setProperty('--p', v.toFixed(4));
  });
  useMotionValueEvent(p2, 'change', (v) => {
    stage2Ref.current?.style.setProperty('--p', v.toFixed(4));
  });
  useMotionValueEvent(p3, 'change', (v) => {
    stage3Ref.current?.style.setProperty('--p', v.toFixed(4));
  });

  return (
    <section id="invitation-card" ref={sectionRef} className="relative h-[440dvh]">
      <div className="sticky top-0 flex h-dvh min-h-[640px] flex-col items-center justify-center overflow-hidden bg-[#38070D] px-[15%] pt-24 pb-32 text-center sm:px-[16%] sm:pt-28 sm:pb-36">
        <img
          src="/images/mughal-arch-maroon.jpg"
          alt=""
          draggable="false"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[360px] items-center justify-center [text-shadow:0_2px_10px_rgba(0,0,0,0.55)]">
          {/* Stage 1: Bismillah & House of Deoda */}
          <motion.div
            ref={stage1Ref}
            style={{ opacity: stage1Opacity, '--p': 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <ArchBismillahContent progress={p1} />
          </motion.div>

          {/* Stage 2: Zahir weds Nabiya */}
          <motion.div
            ref={stage2Ref}
            style={{ opacity: stage2Opacity, '--p': 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <ArchWeddingDetails
              progress={p2}
              groom="Zahir Khan Deoda"
              groomParent="Son of Mr. Wahid Gulamnabi Khan Deoda"
              bride="Nabiya Langa"
              brideParent="Daughter of Mr. Iqbal Mohiddin Khan Langa"
              nikkahDate="Nikkah · Saturday, 26th December 2026"
              hijriDate="16th Rajab, 1448 Hijri"
              timeVenue="After Namaz-e-Asar at Aqsa Masjid, Yerwada"
            />
          </motion.div>

          {/* Stage 3: Kaif weds Shifa */}
          <motion.div
            ref={stage3Ref}
            style={{ opacity: stage3Opacity, '--p': 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <ArchWeddingDetails
              progress={p3}
              groom="Kaif Khan Deoda"
              groomParent="Son of Mr. Javed Maqbool Khan Deoda"
              bride="Shifa Khan"
              brideParent="Daughter of Mr. Anzar Rahim Khan"
              nikkahDate="Nikkah · Friday, 25th December 2026"
              hijriDate="15th Rajab, 1448 Hijri"
              timeVenue="After Namaz-e-Asar at Aqsa Masjid, Yerwada"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ArchWeddingDetails({
  progress,
  groom,
  groomParent,
  bride,
  brideParent,
  nikkahDate,
  hijriDate,
  timeVenue,
}) {
  const labelOpacity = useTransform(progress, [0.02, 0.14], [0, 1]);
  const ornamentOpacity = useTransform(progress, [0.68, 0.76], [0, 1]);

  return (
    <>
      <motion.p
        style={{ opacity: labelOpacity }}
        className="text-[11px] font-medium tracking-[0.28em] text-[#E8CF9A] uppercase sm:text-xs"
      >
        The Wedding Of
      </motion.p>

      <h2 className="mt-3 font-serif text-[26px] font-medium tracking-[0.12em] leading-tight text-[#FAF3E7] uppercase sm:text-[32px]">
        <ScrollRevealChars text={groom} start={0.08} end={0.24} />
      </h2>
      <p className="mt-2 font-serif text-[14px] italic leading-relaxed text-[#FAF3E7]/85 sm:text-[15px]">
        <ScrollRevealChars text={groomParent} start={0.22} end={0.38} />
      </p>

      <p className="my-3 font-script text-[26px] leading-none text-[#E8CF9A] sm:text-[30px]">
        <ScrollRevealChars text="with" start={0.36} end={0.43} />
      </p>

      <h2 className="font-serif text-[26px] font-medium tracking-[0.12em] leading-tight text-[#FAF3E7] uppercase sm:text-[32px]">
        <ScrollRevealChars text={bride} start={0.42} end={0.54} />
      </h2>
      <p className="mt-2 font-serif text-[14px] italic leading-relaxed text-[#FAF3E7]/85 sm:text-[15px]">
        <ScrollRevealChars text={brideParent} start={0.52} end={0.68} />
      </p>

      <motion.div
        style={{ opacity: ornamentOpacity }}
        className="my-5 flex items-center justify-center gap-3"
      >
        <span className="h-px w-12 bg-[#D4AF6A]/55" />
        <span className="size-2 rotate-45 border border-[#E8CF9A]" />
        <span className="h-px w-12 bg-[#D4AF6A]/55" />
      </motion.div>

      <p className="text-[11px] font-medium tracking-[0.24em] text-[#FAF3E7] uppercase sm:text-xs">
        <ScrollRevealChars text={nikkahDate} start={0.72} end={0.84} />
      </p>
      <p className="mt-1.5 font-serif text-[13px] italic text-[#E8CF9A]/90 sm:text-[14px]">
        <ScrollRevealChars text={hijriDate} start={0.82} end={0.9} />
      </p>
      <p className="mt-1 font-serif text-[13px] italic text-[#FAF3E7]/85 sm:text-[14px]">
        <ScrollRevealChars text={timeVenue} start={0.88} end={0.96} />
      </p>
    </>
  );
}

function ArchBismillahContent({ progress }) {
  const bismillahOpacity = useTransform(progress, [0, 0.14], [0, 1]);
  const bismillahY = useTransform(progress, [0, 0.14], [14, 0]);
  const ornamentOpacity = useTransform(progress, [0.24, 0.32], [0, 1]);

  return (
    <>
      <motion.p
        style={{ opacity: bismillahOpacity, y: bismillahY }}
        className="font-arabic text-[28px] leading-loose text-[#FAF3E7] sm:text-[34px]"
        dir="rtl"
      >
        بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </motion.p>

      <p className="mt-1 text-[10px] font-medium tracking-[0.26em] text-[#E8CF9A]/90 uppercase sm:text-[11px]">
        <ScrollRevealChars text="In the name of Allah," start={0.08} end={0.18} />
        <br />
        <ScrollRevealChars text="the Most Gracious, the Most Merciful" start={0.16} end={0.28} />
      </p>

      <motion.div
        style={{ opacity: ornamentOpacity }}
        className="my-5 flex items-center justify-center gap-3"
      >
        <span className="h-px w-12 bg-[#D4AF6A]/55" />
        <span className="size-2 rotate-45 border border-[#E8CF9A]" />
        <span className="h-px w-12 bg-[#D4AF6A]/55" />
      </motion.div>

      <p className="font-serif text-[15px] italic tracking-wide text-[#E8CF9A] sm:text-[16px]">
        <ScrollRevealChars text="Wedding ceremony in the house of" start={0.3} end={0.42} />
      </p>

      <h2 className="mt-2 font-serif text-[17px] font-medium tracking-[0.12em] leading-relaxed text-[#FAF3E7] uppercase sm:text-[19px]">
        <ScrollRevealChars text="Late Haji Maqbool Allauddin" start={0.4} end={0.52} />
        <br />
        <ScrollRevealChars text="Khan Deoda" start={0.5} end={0.58} />
        <span className="my-1.5 block font-serif text-[14px] italic tracking-normal text-[#E8CF9A] lowercase">
          <ScrollRevealChars text="and" start={0.56} end={0.61} />
        </span>
        <ScrollRevealChars text="Late Hajan Zubeda Maqbool" start={0.6} end={0.72} />
        <br />
        <ScrollRevealChars text="Khan Deoda" start={0.7} end={0.78} />
      </h2>

      <p className="mt-6 font-serif text-[15px] italic leading-relaxed text-[#FAF3E7]/85 sm:text-[16px]">
        <ScrollRevealChars text="cordially invites you to celebrate" start={0.78} end={0.87} />
        <br />
        <ScrollRevealChars text="the joyous occasion of the wedding of" start={0.85} end={0.95} />
      </p>
    </>
  );
}

function CoupleWalkPoster() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 flex justify-center"
      style={{ bottom: '13%', height: '26%' }}
      aria-hidden="true"
    >
      <img
        src="/couple-walk-poster.webp"
        alt="Zahir & Nabiya and Kaif & Shifa"
        draggable="false"
        loading="eager"
        decoding="async"
        className="block h-full w-auto select-none"
      />
    </div>
  );
}

export default function HeroSection({ isMuted, onToggleMute }) {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Zoom background smoothly as user scrolls through the entrance
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  // Reveal crest & couple names smoothly on scroll
  const crestOpacity = useTransform(scrollYProgress, [0.1, 0.42], [0, 1]);
  const crestY = useTransform(scrollYProgress, [0.1, 0.42], [22, 0]);
  const crestScale = useTransform(scrollYProgress, [0.1, 0.42], [0.92, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0.2, 0.54], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.2, 0.54], [18, 0]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  const handleScrollCue = () => {
    if (!heroRef.current) return;
    const targetY = heroRef.current.offsetTop + window.innerHeight * 0.72;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <>
      {/* Section 1: Royal Palace Entrance Start Point */}
      <section ref={heroRef} className="relative h-[190dvh]">
        <div className="sticky top-0 flex h-dvh min-h-[640px] flex-col items-center justify-center overflow-hidden bg-[#240C0C] px-6 text-center">
          <motion.div
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: '50% 44%',
              scale: bgScale,
            }}
          >
            <img
              src="/gate-image.webp"
              alt=""
              draggable="false"
              loading="eager"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover select-none"
            />
            <CoupleWalkPoster />
          </motion.div>

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,247,236,0.84) 0%, rgba(255,247,236,0.62) 14%, rgba(255,247,236,0.22) 27%, rgba(255,247,236,0.50) 41%, rgba(255,247,236,0.34) 52%, rgba(255,247,236,0) 63%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center pb-16">
            <motion.div style={{ opacity: crestOpacity, y: crestY, scale: crestScale }}>
              <MonogramCrest />
            </motion.div>

            <motion.div
              style={{ opacity: titleOpacity, y: titleY }}
              className="mt-6 flex flex-col items-center"
            >
              <h1
                className="font-script text-[48px] leading-[1.08] text-[#4A1119] sm:text-[60px]"
                style={{
                  textShadow:
                    '0 2px 24px rgba(255,248,236,0.98), 0 0 12px rgba(255,248,236,0.95)',
                }}
              >
                Zahir{' '}
                <span className="mx-1 font-serif text-[20px] font-medium italic tracking-wide text-[#73232E] sm:text-[24px]">
                  weds
                </span>{' '}
                Nabiya
              </h1>

              <div className="my-2 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#6E202B]/45" />
                <span className="font-serif text-base italic text-[#6E202B]">&amp;</span>
                <span className="h-px w-10 bg-[#6E202B]/45" />
              </div>

              <p
                className="font-script text-[48px] leading-[1.08] text-[#4A1119] sm:text-[60px]"
                style={{
                  textShadow:
                    '0 2px 24px rgba(255,248,236,0.98), 0 0 12px rgba(255,248,236,0.95)',
                }}
              >
                Kaif{' '}
                <span className="mx-1 font-serif text-[20px] font-medium italic tracking-wide text-[#73232E] sm:text-[24px]">
                  weds
                </span>{' '}
                Shifa
              </p>
            </motion.div>
          </div>

          <div className="absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-3">
            <motion.button
              type="button"
              onClick={handleScrollCue}
              style={{ opacity: scrollCueOpacity, textShadow: '0 1px 10px rgba(255,248,236,0.9)' }}
              className="group flex cursor-pointer flex-col items-center gap-1 text-[#3D161B] transition-opacity hover:opacity-80"
            >
              <span className="text-[10px] font-medium tracking-[0.35em] uppercase">Scroll</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="size-4 stroke-[1.75]" />
              </motion.span>
            </motion.button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Play music' : 'Pause music'}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E8CF9A]/40 bg-[#B38E5D]/85 px-5 py-2 text-[11px] font-medium tracking-[0.22em] text-[#2A1710] uppercase shadow-[0_6px_20px_rgba(30,15,8,0.25)] backdrop-blur-sm transition-transform hover:bg-[#A68150] active:scale-95"
            >
              {isMuted ? (
                <>
                  <Play className="size-3.5 fill-current" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="size-3.5 fill-current" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Unified Single-Archway Scroll Story (Bismillah -> Zahir & Nabiya -> Kaif & Shifa) */}
      <UnifiedArchSection />
    </>
  );
}
