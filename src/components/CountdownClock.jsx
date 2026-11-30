import React, { useEffect, useState } from 'react';

const TARGET = new Date('2026-12-25T22:00:00+05:30').getTime();

function getTimeLeft() {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor((diff % 86400000) / 3600000),
    Minutes: Math.floor((diff % 3600000) / 60000),
    Seconds: Math.floor((diff % 60000) / 1000),
  };
}

export default function CountdownClock() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="border-y border-[#D4AF6A]/25 bg-[#24060A] px-6 py-14 text-center text-[#FAF3E7]">
      <p className="eyebrow text-[#E8CF9A]/75">Counting down to</p>
      <h2 className="mt-2 font-serif text-3xl italic">the Celebrations</h2>

      <div className="mt-8 grid grid-cols-4 divide-x divide-[#D4AF6A]/20">
        {Object.entries(timeLeft).map(([label, value]) => (
          <div key={label}>
            <span className="block font-serif text-4xl tabular-nums text-[#E8CF9A]">{String(value).padStart(2, '0')}</span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-[#FAF3E7]/65">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
