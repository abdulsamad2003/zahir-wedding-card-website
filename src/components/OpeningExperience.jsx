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
