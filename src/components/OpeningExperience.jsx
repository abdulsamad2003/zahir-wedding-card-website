import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CURTAIN_EASE = [0.65, 0, 0.22, 1];

function CurtainPanel({ side, isOpening }) {
  const isLeft = side === 'left';

  return (
    <motion.div
      className={`absolute inset-y-0 w-1/2 overflow-hidden ${isLeft ? 'left-0' : 'right-0'}`}
      style={{ transformOrigin: isLeft ? 'left center' : 'right center' }}
      initial={false}
      animate={
        isOpening
          ? { x: isLeft ? '-100%' : '100%', scaleX: 0.9 }
          : { x: '0%', scaleX: 1 }
      }
      transition={{ duration: 1.9, delay: 0.15, ease: CURTAIN_EASE }}
    >
      <img
        src="/images/curtain-velvet.jpg"
        alt=""
        draggable={false}
        className={`absolute inset-y-0 h-full w-[200%] max-w-none object-cover ${
          isLeft ? 'left-0' : 'right-0'
        }`}
      />
      {/* Soft center-seam depth shadow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isLeft
            ? 'linear-gradient(to right, rgba(20,4,6,0.25) 0%, transparent 18%, transparent 82%, rgba(15,2,4,0.45) 100%)'
            : 'linear-gradient(to left, rgba(20,4,6,0.25) 0%, transparent 18%, transparent 82%, rgba(15,2,4,0.45) 100%)',
        }}
      />
    </motion.div>
  );
}

function HangingLatkan({ side }) {
  const isLeft = side === 'left';
  return (
    <motion.svg
      viewBox="0 0 36 120"
      className={`pointer-events-none absolute top-[13%] z-20 h-28 w-9 drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] sm:h-32 ${
        isLeft ? 'left-5 sm:left-8' : 'right-5 sm:right-8'
      }`}
      style={{ transformOrigin: 'top center' }}
      animate={{ rotate: isLeft ? [-1.5, 1.5, -1.5] : [1.5, -1.5, 1.5] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      fill="none"
      aria-hidden="true"
    >
      <line x1="18" y1="0" x2="18" y2="54" stroke="#D4AF6A" strokeWidth="1.2" strokeDasharray="2 3" />
      <circle cx="18" cy="14" r="2.2" fill="#FAF0DC" />
      <circle cx="18" cy="28" r="2.2" fill="#FAF0DC" />
      <circle cx="18" cy="42" r="2.2" fill="#FAF0DC" />
      {/* Gold Mughal bell/dome */}
      <path d="M10 62 C10 53, 26 53, 26 62 L29 70 H7 Z" fill="#C89F59" stroke="#F0D59B" strokeWidth="0.9" />
      <circle cx="18" cy="53" r="2.5" fill="#F0D59B" />
      {/* Hanging pearl & gold strands */}
      <line x1="11" y1="70" x2="10" y2="96" stroke="#D4AF6A" strokeWidth="0.9" />
      <line x1="18" y1="70" x2="18" y2="108" stroke="#D4AF6A" strokeWidth="1" />
      <line x1="25" y1="70" x2="26" y2="96" stroke="#D4AF6A" strokeWidth="0.9" />
      <circle cx="10" cy="98" r="2.4" fill="#FAF0DC" />
      <circle cx="18" cy="110" r="3" fill="#FAF0DC" />
      <circle cx="26" cy="98" r="2.4" fill="#FAF0DC" />
    </motion.svg>
  );
}

export default function OpeningExperience({ onOpen, onDone }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
    setTimeout(onDone, 2100);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-center"
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label="Tap to open wedding invitation"
        className="relative h-dvh w-full max-w-[600px] cursor-pointer overflow-hidden select-none"
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
      >
        {/* Warm golden light bloom as the curtains part */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,244,220,0.65), rgba(255,244,220,0) 68%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpening ? [0, 0.9, 0] : 0 }}
          transition={{ duration: 1.8, delay: 0.2, times: [0, 0.35, 1] }}
        />

        <CurtainPanel side="left" isOpening={isOpening} />
        <CurtainPanel side="right" isOpening={isOpening} />

        {/* Hanging Pearl & Gold Latkans on Left and Right */}
        <motion.div
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -20 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <HangingLatkan side="left" />
          <HangingLatkan side="right" />
        </motion.div>

        {/* Top-Center Royal Crystal & Floral Jhoomer */}
        <motion.div
          className="pointer-events-none absolute top-0 left-1/2 z-20 -translate-x-1/2"
          style={{ transformOrigin: 'top center' }}
          animate={
            isOpening
              ? { opacity: 0, y: -45, scale: 0.94 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.85, ease: CURTAIN_EASE }}
        >
          <div
            className="pointer-events-none absolute top-14 left-1/2 size-64 -translate-x-1/2 rounded-full blur-xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,222,145,0.34) 0%, rgba(255,200,110,0.12) 45%, transparent 72%)',
            }}
          />
          <motion.img
            src="/images/jhoomer.png"
            alt=""
            draggable={false}
            className="relative w-[190px] drop-shadow-[0_14px_26px_rgba(10,2,4,0.6)] sm:w-[230px]"
            style={{ transformOrigin: 'top center' }}
            animate={{ rotate: [-0.9, 0.9, -0.9] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* Center Seam Gold Medallion Clasp */}
        <motion.div
          className="pointer-events-none absolute top-[54%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          animate={isOpening ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          <div className="relative flex size-20 items-center justify-center rounded-full border border-[#E8CF9A]/65 bg-[#3D0910]/90 shadow-[0_8px_28px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:size-24">
            <span className="absolute -inset-2 animate-ping rounded-full border border-[#E8CF9A]/35 [animation-duration:2.6s]" />
            <div className="absolute inset-1.5 rounded-full border border-[#D4AF6A]/45" />
            <div className="flex flex-col items-center leading-none text-[#E8CF9A]">
              <span className="font-serif text-[13px] tracking-[0.14em] sm:text-[15px]">
                K&amp;S
              </span>
              <span className="my-1 h-px w-6 bg-[#D4AF6A]/60" />
              <span className="font-serif text-[13px] tracking-[0.14em] sm:text-[15px]">
                Z&amp;N
              </span>
            </div>
          </div>
        </motion.div>

        {/* Subtle bottom vignette & "TAP TO OPEN" prompt */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-black/70 via-black/25 to-transparent pt-16 pb-10"
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.35 }}
        >
          <motion.p
            className="font-serif text-[13px] font-medium tracking-[0.38em] text-[#FBF6EC] uppercase [text-shadow:0_2px_10px_rgba(0,0,0,0.8)]"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            Tap to Open
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}
