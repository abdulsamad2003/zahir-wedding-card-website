import React from 'react';
import { MapPin, Moon, Navigation } from 'lucide-react';
import { Reveal } from './ui';

const summaryDates = [
  { title: 'Kaif Nikah', date: '25', day: 'Friday', time: 'After Asar' },
  { title: 'Zahir Nikah', date: '26', day: 'Saturday', time: 'After Asar' },
  { title: 'Reception', date: '27', day: 'Sunday', time: '7:00 PM' },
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

const receptionEvent = {
  title: 'Reception',
  subtitle: 'Kaif & Shifa · Zahir & Nabiya',
  day: 'Sunday',
  date: '27 December 2026',
  hijri: '17 Rajab, 1448 Hijri',
  time: '7:00 PM onwards',
  venue: 'K. K. Mangal Lawns',
  address: 'Tingre Nagar, Airport Road, Pune - 411006',
  mapQuery: 'K. K. Mangal Lawns, Tingre Nagar, Airport Road, Pune 411006',
};

function UnifiedNikkahSection() {
  return (
    <section className="relative isolate flex min-h-dvh flex-col items-center justify-start overflow-hidden bg-[#24080D] pt-[27dvh] pb-20 text-center sm:pt-[28dvh]">
      <img
        src="/images/nikkah-masjid-arch.jpg"
        alt=""
        draggable="false"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Spacious single-column Nikkah layout inside the Masjid Dusk Archway */}
      <Reveal className="relative z-10 mx-auto flex w-full max-w-[330px] flex-col items-center px-4 text-[#FAF3E7] [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
        <Moon className="size-5 stroke-[1.5] text-[#E8CF9A]" />

        <h2 className="mt-2 font-serif text-[28px] font-medium tracking-[0.28em] text-[#FAF3E7] uppercase sm:text-[32px]">
          Nikkah
        </h2>

        <div className="my-4 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#D4AF6A]/55" />
          <span className="size-1.5 rotate-45 border border-[#E8CF9A]" />
          <span className="h-px w-10 bg-[#D4AF6A]/55" />
        </div>

        <div className="space-y-4">
          {nikkahCeremonies.map((c) => (
            <div key={c.couple}>
              <p className="font-script text-[30px] leading-tight text-[#E8CF9A] sm:text-[34px]">
                {c.couple}
              </p>
              <p className="mt-0.5 text-[11px] font-medium tracking-[0.2em] text-[#FAF3E7] uppercase">
                {c.day}, {c.dateNum}
                {c.suffix} {c.monthYear}
              </p>
              <p className="mt-0.5 font-serif text-[12.5px] italic text-[#E8CF9A]/85">
                {c.hijri}
              </p>
            </div>
          ))}
        </div>

        <div className="my-4 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#D4AF6A]/55" />
          <span className="size-1.5 rotate-45 border border-[#E8CF9A]" />
          <span className="h-px w-10 bg-[#D4AF6A]/55" />
        </div>

        <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#FAF3E7]/90 uppercase">
          After Namaz-e-Asar
        </p>
        <p className="mt-1 text-[11.5px] font-semibold tracking-[0.22em] text-[#E8CF9A] uppercase">
          Aqsa Masjid, Yerwada
        </p>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            'Aqsa Masjid, Yerwada, Pune'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/65 bg-[#B38E5D] px-6 py-2 text-[10px] font-medium tracking-[0.22em] text-[#240C0C] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform hover:bg-[#C69F6B] active:scale-95"
        >
          <MapPin className="size-3.5" />
          <span>Directions</span>
        </a>
      </Reveal>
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

      {/* Reception (Open-Air Garden Lawn with Soft Ivory Mist, No Box) */}
      <section className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#F5EFE6] px-6 pt-24 pb-16 text-center">
        <img
          src="/images/reception-lawn.jpg"
          alt="Reception garden lawn"
          draggable="false"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        />
        {/* Soft radial ivory mist in the center only — no box, keeps flowers & lawn visible */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 90% 56% at 50% 52%, rgba(251,246,238,0.96) 0%, rgba(251,246,238,0.85) 48%, rgba(251,246,238,0.3) 76%, rgba(251,246,238,0) 95%)',
          }}
          aria-hidden="true"
        />

        <Reveal className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col items-center text-[#3D1017] [text-shadow:0_1px_12px_rgba(255,250,242,0.95)]">
          <p className="text-[11px] font-semibold tracking-[0.32em] text-[#7A3B43] uppercase">
            Evening Garden Reception
          </p>
          <h2 className="mt-2 font-serif text-[38px] font-semibold tracking-[0.22em] text-[#3D1017] uppercase sm:text-[44px]">
            {receptionEvent.title}
          </h2>
          <p className="mt-2.5 font-serif text-[20px] font-medium italic tracking-wide text-[#5B1D26] sm:text-[23px]">
            {receptionEvent.subtitle}
          </p>

          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#8C5B5E]/50" />
            <span className="size-2 rotate-45 border border-[#6B2D35]" />
            <span className="h-px w-12 bg-[#8C5B5E]/50" />
          </div>

          <p className="text-xs font-semibold tracking-[0.3em] text-[#6B2D35] uppercase">
            {receptionEvent.day}
          </p>
          <p className="mt-1.5 font-serif text-[52px] font-bold italic leading-none text-[#3D1017] sm:text-[60px]">
            27<sup className="ml-0.5 text-[24px] font-semibold text-[#7A3B43]">th</sup>
          </p>
          <p className="mt-2 text-[13px] font-semibold tracking-[0.28em] text-[#3D1017] uppercase sm:text-sm">
            December 2026
          </p>
          <p className="mt-1.5 font-serif text-[15px] font-medium italic text-[#7A3B43]">
            {receptionEvent.hijri}
          </p>
          <p className="mt-1 text-xs font-semibold tracking-[0.22em] text-[#3D1017]/90 uppercase">
            {receptionEvent.time}
          </p>

          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#8C5B5E]/50" />
            <MapPin className="size-4 text-[#6B2D35]" />
            <span className="h-px w-12 bg-[#8C5B5E]/50" />
          </div>

          <p className="font-serif text-[24px] font-semibold tracking-[0.06em] text-[#3D1017] uppercase sm:text-[28px]">
            {receptionEvent.venue}
          </p>
          <p className="mt-1.5 max-w-[300px] text-[13.5px] font-medium leading-relaxed tracking-[0.05em] text-[#4E2328] sm:text-[14.5px]">
            {receptionEvent.address}
          </p>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(receptionEvent.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#4E151D] px-7 py-2.5 text-xs font-medium tracking-[0.24em] text-[#FAF3E7] uppercase shadow-[0_8px_24px_rgba(61,16,23,0.32)] transition-transform hover:bg-[#3B0F15] active:scale-95"
          >
            <Navigation className="size-4" />
            <span>Directions</span>
          </a>
        </Reveal>
      </section>
    </>
  );
}
