import React from 'react';
import { Ornament } from './ui';

export default function Footer() {
  return (
    <footer className="bg-[#1B0407] px-6 pt-12 pb-24 text-center text-[#FAF3E7]">
      <p className="font-serif text-lg italic text-[#E8CF9A]/85">With best compliments from,</p>
      <p className="mt-1 font-serif text-2xl sm:text-3xl">All Deoda Family &amp; Friends</p>
      <p className="mt-1 font-serif text-[15px] italic text-[#FAF3E7]/70">
        Royal Construction Company &middot; N.M Constructions &middot; ENA Infrastructure LLP
      </p>

      <Ornament className="my-8" />

      <p className="font-serif text-3xl text-[#E8CF9A] sm:text-4xl">
        Z <span className="italic">&amp;</span> N &middot; K <span className="italic">&amp;</span> S
      </p>
      <p className="eyebrow mt-2 text-[#FAF3E7]/60">25 – 27 · 12 · 2026</p>
    </footer>
  );
}
