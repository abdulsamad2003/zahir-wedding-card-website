import React from 'react';
import { motion } from 'framer-motion';

const STRIDE_DURATION = 1.6; // full 2-step cycle (0.8s per footstep)

export default function WalkingCouple() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[15%] z-[5] flex flex-col items-center">
      <motion.div
        className="relative aspect-[788/1044] w-[198px] select-none sm:w-[214px]"
        style={{ transformOrigin: 'bottom center' }}
        animate={{
          y: [0, -3.5, 0, -3.5, 0],
          x: [-1.5, 1.5, -1.5],
          rotate: [-0.8, 0.8, -0.8],
        }}
        transition={{
          duration: STRIDE_DURATION,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Base Stride Frame 1 (left heel lifted, right foot planted) */}
        <img
          src="/images/couple-step-1.png"
          alt="Alyan and Madiha walking hand-in-hand down the palace aisle"
          draggable={false}
          className="absolute inset-0 size-full object-contain drop-shadow-[0_8px_14px_rgba(35,18,8,0.22)]"
        />

        {/* Opposite Stride Frame 2 (right heel lifted, left foot planted) */}
        <motion.img
          src="/images/couple-step-2.png"
          alt=""
          draggable={false}
          aria-hidden="true"
          className="absolute inset-0 size-full object-contain drop-shadow-[0_8px_14px_rgba(35,18,8,0.22)]"
          animate={{
            opacity: [0, 0, 1, 1, 0],
          }}
          transition={{
            duration: STRIDE_DURATION,
            times: [0, 0.2, 0.45, 0.75, 1],
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Soft marble floor contact shadow synced to footsteps */}
      <motion.div
        className="-mt-2.5 h-3 w-40 rounded-full bg-[#2B170B]/25 blur-[6px]"
        animate={{
          scaleX: [1, 0.94, 1, 0.94, 1],
          opacity: [0.65, 0.45, 0.65, 0.45, 0.65],
        }}
        transition={{
          duration: STRIDE_DURATION,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
