import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { Ornament, Reveal, SectionTitle } from './ui';

const compliments = [
  'Haji Gulam Mustafa Maqbool Khan Deoda',
  'Haji Gulam Hussain Khan Deoda',
  'Haji Anwar Karim Khan Deoda',
  'Haji Gulam Nabi Maqbool Khan Deoda',
  'Haji Mehmood Asgar Khan Deoda',
  'Haji Akhtar Maqbool Khan Deoda',
  'Haji Mehboob Manwar Khan Deoda',
  'Haji Ashfaque Maqbool Khan Deoda',
  'Mr. Bilal Iqbal Khan Deoda',
  'Mr. Murtuza Yasin Khan Deoda',
];

const firms = [
  'Royal Construction Company',
  'N.M Constructions',
  'ENA Infrastructure LLP',
];

const rsvpContacts = [
  { phone: '9823455861', name: 'Haji Gulam Mustafa Maqbool Khan Deoda' },
  { phone: '9822772241', name: 'Haji Gulam Nabi Maqbool Khan Deoda' },
  { phone: '9975737866', name: 'Haji Akhtar Maqbool Khan Deoda' },
];

function RoyalPalaceCrest() {
  return (
    <div className="mx-auto max-w-[440px] rounded-3xl border border-[#C8A05B]/45 bg-[#38070D] px-6 py-8 text-[#FAF3E7] shadow-[0_20px_50px_rgba(45,10,15,0.28)]">
      <div className="relative rounded-2xl border border-[#D4AF6A]/30 px-5 py-7">
        {/* Luxury Crown & Palace Emblem */}
        <svg
          viewBox="0 0 80 44"
          className="mx-auto h-9 w-16 text-[#D4AF6A]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 4 L47 16 L62 11 L56 26 H24 L18 11 L33 16 Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M22 31 H58" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M16 36 H64" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" strokeLinecap="round" />
          <circle cx="40" cy="4" r="2" fill="currentColor" />
          <circle cx="18" cy="11" r="1.8" fill="currentColor" />
          <circle cx="62" cy="11" r="1.8" fill="currentColor" />
        </svg>

        <p className="mt-2 font-script text-[38px] leading-none text-[#E8CF9A] sm:text-[42px]">
          Royal Palace
        </p>
        <p className="mt-1 text-[9.5px] font-medium tracking-[0.38em] text-[#D4AF6A]/85 uppercase">
          Residence &amp; RSVP
        </p>

        <div className="mx-auto my-5 h-px w-16 bg-[#D4AF6A]/40" />

        <p className="font-serif text-[17px] leading-relaxed text-[#FAF3E7]/90">
          Sr. No. 149, Plot No. 44, Lane No. 1,
          <br />
          Sanjay Park, Airport Road, Pune - 411032
        </p>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            'Royal Palace, Sr. No. 149, Plot No. 44, Lane No. 1, Sanjay Park, Airport Road, Pune 411032'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/50 bg-[#52141E]/80 px-4 py-1.5 text-[10px] font-medium tracking-[0.22em] text-[#E8CF9A] uppercase transition-colors hover:bg-[#661926]"
        >
          <MapPin className="size-3.5" />
          <span>View Location</span>
        </a>

        <div className="mx-auto my-6 h-px w-16 bg-[#D4AF6A]/40" />

        <p className="text-[10px] font-medium tracking-[0.32em] text-[#E8CF9A] uppercase">
          R.S.V.P.
        </p>
        <ul className="mt-3 space-y-2.5 text-center">
          {rsvpContacts.map((c) => (
            <li key={c.phone}>
              <a
                href={`tel:+91${c.phone}`}
                className="group inline-flex flex-col items-center transition-opacity hover:opacity-85"
              >
                <span className="font-serif text-[16px] text-[#FAF3E7]">{c.name}</span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-[#E8CF9A]">
                  <Phone className="size-3" />
                  <span>{c.phone}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function CoupleSection() {
  return (
    <section className="bg-[#FAF3E7] px-5 pt-12 pb-14 text-center">
      <SectionTitle eyebrow="With compliments" title="With Best Compliments" />

      <Reveal>
        <ul className="space-y-1.5 font-serif text-[20px] leading-snug text-ink">
          {compliments.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <p className="mt-4 font-serif text-[16px] italic text-muted">
          All Deoda Family &amp; Friends
        </p>
      </Reveal>

      <Ornament className="my-8" />

      <Reveal>
        <p className="eyebrow text-gold">Firms</p>
        <ul className="mt-3 space-y-1 font-serif text-[18px] leading-snug text-ink">
          {firms.map((firm) => (
            <li key={firm}>{firm}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12">
        <p className="font-arabic text-2xl text-gold" dir="rtl">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
        <p className="mt-2 font-serif text-lg italic">&ldquo;And We created you in pairs.&rdquo;</p>
        <p className="eyebrow mt-2 text-muted">Qur&rsquo;an 78:8</p>
      </Reveal>

      <Reveal className="mt-12">
        <RoyalPalaceCrest />
      </Reveal>
    </section>
  );
}
