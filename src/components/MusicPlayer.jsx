import React, { useEffect, useRef } from 'react';

const BG_AUDIO_SRC = encodeURI('/vidssave.com Alfaaz (Instrumental) 128KBPS.mp3');

export default function MusicPlayer({ isMuted }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;
    let resumeHandler = null;

    if (!isMuted) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          resumeHandler = () => {
            audioRef.current?.play().catch(() => {});
          };
          window.addEventListener('pointerdown', resumeHandler, { once: true });
        });
      }
    } else {
      audio.pause();
    }

    return () => {
      if (resumeHandler) {
        window.removeEventListener('pointerdown', resumeHandler);
      }
    };
  }, [isMuted]);

  return <audio ref={audioRef} src={BG_AUDIO_SRC} loop preload="auto" />;
}
