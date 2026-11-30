import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Moon, Navigation } from 'lucide-react';
import { Reveal } from './ui';

const summaryDates = [
  { title: 'Kaif Nikah', date: '25', day: 'Friday', time: 'After Asar' },
  { title: 'Zahir Nikah', date: '26', day: 'Saturday', time: 'After Asar' },
  { title: 'Walima', date: '27', day: 'Sunday', time: '7:00 PM' },
];

const nikkahCeremonies = [
  {
    couple: 'Kaif & Shifa',
    day: 'Friday',
    dateNum: '25',
    suffix: 'th',
    monthYear: 'December 2026',
    hijri: '15 Rajab, 1448 Hijri',
    time: 'After Namaz-e-Asar',
    venue: 'Aqsa Masjid, Yerwada',
    mapQuery: 'Aqsa Masjid, Yerwada, Pune',
  },
  {
    couple: 'Zahir & Nabiya',
    day: 'Saturday',
    dateNum: '26',
    suffix: 'th',
    monthYear: 'December 2026',
    hijri: '16 Rajab, 1448 Hijri',
    time: 'After Namaz-e-Asar',
    venue: 'Aqsa Masjid, Yerwada',
    mapQuery: 'Aqsa Masjid, Yerwada, Pune',
  },
];

const walimaEvent = {
  arabic: 'دعوة وليمة',
  title: 'Dawat-e-Walima',
  subtitle: 'Reception of Kaif & Shifa and Zahir & Nabiya',
  day: 'Sunday',
  date: '27 December 2026',
  hijri: '17 Rajab, 1448 Hijri',
  time: '7:00 PM onwards',
  venue: 'K. K. Mangal Lawns',
  address: 'Tingre Nagar, Airport Road, Pune - 411006',
  mapQuery: 'K. K. Mangal Lawns, Tingre Nagar, Airport Road, Pune 411006',
};

function NikkahCardContent({ ceremony }) {
  return (
    <div className="flex flex-col items-center text-center text-[#4E151D]">
      <Moon className="size-5 stroke-[1.5] text-[#6B2D35]" />

      <p className="mt-1.5 text-[9.5px] font-medium tracking-[0.26em] text-[#6B2D35] uppercase sm:text-[10px]">
        And We Said Yes
      </p>
      <h3 className="mt-0.5 font-serif text-[18px] font-medium tracking-[0.14em] text-[#4E151D] uppercase sm:text-[20px]">
        {ceremony.couple}
      </h3>
      <p className="text-[10px] font-semibold tracking-[0.34em] text-[#7A3B43] uppercase">
        Nikkah
      </p>

      <div className="my-2 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-[#8C5B5E]/40" />
        <span className="size-1.5 rotate-45 border border-[#6B2D35]" />
        <span className="h-px w-10 bg-[#8C5B5E]/40" />
      </div>

      <p className="text-[10px] font-medium tracking-[0.26em] text-[#6B2D35] uppercase">
        {ceremony.day}
      </p>

      <p className="mt-0.5 font-serif text-[32px] font-semibold italic leading-none text-[#4E151D] sm:text-[36px]">
        {ceremony.dateNum}
        <sup className="ml-0.5 text-[16px] font-medium">{ceremony.suffix}</sup>
      </p>

      <p className="mt-1 text-[10.5px] font-medium tracking-[0.24em] text-[#4E151D] uppercase sm:text-[11px]">
        {ceremony.monthYear}
      </p>
      <p className="mt-0.5 font-serif text-[12px] italic text-[#7A3B43]">{ceremony.hijri}</p>
      <p className="mt-0.5 text-[10px] font-medium tracking-[0.18em] text-[#4E151D] uppercase">
        {ceremony.time}
      </p>
      <p className="mt-1 text-[10.5px] font-semibold tracking-[0.2em] text-[#4E151D] uppercase sm:text-[11px]">
        {ceremony.venue}
      </p>

      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ceremony.mapQuery)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#5B2E35] px-5 py-1.5 text-[10px] font-medium tracking-[0.22em] text-[#FAF3E7] uppercase shadow-[0_6px_18px_rgba(78,21,29,0.28)] transition-transform hover:bg-[#492228] active:scale-95"
      >
        <MapPin className="size-3.5" />
        <span>Directions</span>
      </a>
    </div>
  );
}

function UnifiedNikkahSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.5', 'end end'],
  });

  const stage1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.44, 0.52], [0, 1, 1, 0]);
  const stage1Y = useTransform(scrollYProgress, [0, 0.12], [18, 0]);
  const stage2Opacity = useTransform(scrollYProgress, [0.5, 0.6, 1], [0, 1, 1]);
  const stage2Y = useTransform(scrollYProgress, [0.5, 0.6], [18, 0]);

  return (
    <section ref={sectionRef} className="relative h-[260dvh]">
      <div className="sticky top-0 flex h-dvh min-h-[660px] flex-col items-center justify-start overflow-hidden bg-[#F5E8D3]">
        <img
          src="/images/mughal-arch-nikkah.jpg"
          alt=""
          draggable="false"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        />

        {/* Upper cream archway content (leaves floral parda & seated couple clear below) */}
        <div className="relative z-10 mt-[11dvh] w-full max-w-[330px] px-4 sm:mt-[11.5dvh]">
          <motion.div
            style={{ opacity: stage1Opacity, y: stage1Y }}
            className="absolute inset-x-0 top-0"
          >
            <NikkahCardContent ceremony={nikkahCeremonies[0]} />
          </motion.div>

          <motion.div
            style={{ opacity: stage2Opacity, y: stage2Y }}
            className="absolute inset-x-0 top-0"
          >
            <NikkahCardContent ceremony={nikkahCeremonies[1]} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function EventTimeline() {
  return (
    <>
      {/* 25 / 26 / 27 December 2026 Overview */}
      <section className="bg-[#FAF3E7] pt-12 pb-10 text-center">
        <Reveal delay={0.1} className="px-6">
          <div className="grid grid-cols-3 divide-x divide-gold/30">
            {summaryDates.map((e) => (
              <div key={e.title} className="px-2">
                <p className="font-serif text-xl italic text-ink sm:text-2xl">{e.title}</p>
                <p className="mt-1 font-serif text-5xl leading-none text-gold sm:text-6xl">{e.date}</p>
                <p className="eyebrow mt-3 text-[10px] text-ink">{e.day}</p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{e.time}</p>
              </div>
            ))}
          </div>
          <p className="eyebrow mt-6 text-muted">December 2026</p>
        </Reveal>
      </section>

      {/* Unified Cream Mughal Archway for Kaif & Zahir Nikkah */}
      <UnifiedNikkahSection />

      {/* Dawat-e-Walima (Custom Evening Garden Mughal Archway) */}
      <section className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#240811] px-[15%] pt-32 pb-36 text-center sm:px-[16%] sm:pt-36 sm:pb-40">
        <img
          src="/images/walima-garden-arch.jpg"
          alt=""
          draggable="false"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(28,6,14,0.62) 0%, rgba(28,6,14,0.34) 48%, rgba(28,6,14,0) 75%)',
          }}
          aria-hidden="true"
        />

        <Reveal className="relative z-10 mx-auto flex w-full max-w-[340px] flex-col items-center [text-shadow:0_2px_10px_rgba(0,0,0,0.55)]">
          <p className="font-arabic text-[28px] leading-tight text-[#E8CF9A] sm:text-[32px]" dir="rtl">
            {walimaEvent.arabic}
          </p>
          <h2 className="mt-1.5 font-serif text-[26px] font-medium tracking-[0.14em] text-[#FAF3E7] uppercase sm:text-[30px]">
            {walimaEvent.title}
          </h2>
          <p className="mt-1.5 font-serif text-[14px] italic leading-snug text-[#E8CF9A]/90 sm:text-[15px]">
            {walimaEvent.subtitle}
          </p>

          <div className="my-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D4AF6A]/55" />
            <span className="size-1.5 rotate-45 border border-[#E8CF9A]" />
            <span className="h-px w-10 bg-[#D4AF6A]/55" />
          </div>

          <p className="text-[10.5px] font-medium tracking-[0.28em] text-[#E8CF9A]/85 uppercase">
            {walimaEvent.day}
          </p>
          <p className="mt-1 font-serif text-[36px] font-semibold italic leading-none text-[#FAF3E7] sm:text-[42px]">
            27<sup className="ml-0.5 text-[18px] font-medium">th</sup>
          </p>
          <p className="mt-1.5 text-[11px] font-medium tracking-[0.26em] text-[#FAF3E7] uppercase sm:text-xs">
            December 2026
          </p>
          <p className="mt-1 font-serif text-[13px] italic text-[#E8CF9A]">
            {walimaEvent.hijri}
          </p>
          <p className="mt-0.5 text-[10.5px] font-medium tracking-[0.2em] text-[#FAF3E7]/90 uppercase">
            {walimaEvent.time}
          </p>

          <div className="my-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D4AF6A]/55" />
            <MapPin className="size-3.5 text-[#E8CF9A]" />
            <span className="h-px w-10 bg-[#D4AF6A]/55" />
          </div>

          <p className="font-serif text-[20px] font-medium tracking-[0.06em] text-[#FAF3E7] uppercase sm:text-[22px]">
            {walimaEvent.venue}
          </p>
          <p className="mt-1 max-w-[260px] text-[11.5px] leading-relaxed tracking-[0.08em] text-[#FAF3E7]/80">
            {walimaEvent.address}
          </p>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(walimaEvent.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF6A]/60 bg-[#B38E5D] px-6 py-2 text-[10.5px] font-medium tracking-[0.22em] text-[#240C0C] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform hover:bg-[#C69F6B] active:scale-95"
          >
            <Navigation className="size-3.5" />
            <span>Directions</span>
          </a>
        </Reveal>
      </section>
    </>
  );
}
