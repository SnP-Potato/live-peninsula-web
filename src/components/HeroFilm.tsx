'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A recording of the real app, captured at the Mac's full Retina resolution:
 * the Now Playing indicator, the notch opening into the music card, and the
 * volume indicator. Plays muted on a loop with a pause button; reduced motion
 * shows the poster until someone presses play.
 */
export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.play().catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  };

  return (
    <div className="relative rounded-[26px] bg-[#0d0d0f] p-[9px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/10 sm:rounded-[30px] sm:p-3">
      <div className="relative aspect-[1080/350] overflow-hidden rounded-[17px] bg-[#b8cdf0] sm:rounded-[19px]">
        <video
          ref={ref}
          className="absolute inset-0 size-full object-cover"
          muted
          loop
          playsInline
          preload="auto"
          poster="/imgs/notch-demo-poster.jpg"
          aria-label="Live Peninsula in a MacBook notch: the Now Playing indicator, the notch opening into the music card, then the volume indicator"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/vids/notch-demo.mp4" type="video/mp4" />
        </video>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause video' : 'Play video'}
          className="pressable absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/55 sm:right-3 sm:bottom-3"
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <rect x="2.5" y="1.5" width="3" height="11" rx="1" fill="currentColor" />
              <rect x="8.5" y="1.5" width="3" height="11" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3.5 1.8v10.4a.8.8 0 0 0 1.2.7l8.4-5.2a.8.8 0 0 0 0-1.4L4.7 1.1a.8.8 0 0 0-1.2.7z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
