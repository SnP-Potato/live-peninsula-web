'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { MenuBar, nowPlaying } from './NotchMocks';
import { Next, Pause, Prev } from './glyphs';

/**
 * The Glass Clarity slider from Settings › Notch Material, on a mock-up of the
 * notch. Low is solid black; high is clear Liquid Glass that bends the
 * wallpaper at its edges, catches light on its rim and lets the colour through.
 *
 * The edge bending is an SVG displacement filter on backdrop-filter, which only
 * Chromium draws; other browsers get the same glass without the bend.
 */
export default function GlassDemo() {
  const id = useId();
  const filterId = `lg-${id.replace(/[^a-zA-Z0-9]/g, '')}`;
  const [value, setValue] = useState(70);
  const islandRef = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<{ map: string; w: number; h: number } | null>(null);
  const [bends, setBends] = useState(false);

  useEffect(() => {
    setBends(/Chrome\//.test(navigator.userAgent));
  }, []);

  // Build a displacement map for the island's shape: near the left, right and
  // bottom edges each pixel samples from further inside, so the wallpaper
  // looks pulled through a lens. Rebuilt when the island changes size.
  useEffect(() => {
    const el = islandRef.current;
    if (!el || !bends) return;
    const build = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const r = 30;
      const band = 26;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const img = ctx.createImageData(w, h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let nx = 0;
          let ny = 0;
          let d = Infinity;
          const inLeft = x < r && y > h - r;
          const inRight = x > w - r && y > h - r;
          if (inLeft || inRight) {
            const cx = inLeft ? r : w - r;
            const cy = h - r;
            const vx = x - cx;
            const vy = y - cy;
            const len = Math.hypot(vx, vy) || 1;
            d = r - len;
            nx = -vx / len;
            ny = -vy / len;
          } else {
            const left = x;
            const right = w - 1 - x;
            const bottom = h - 1 - y;
            d = Math.min(left, right, bottom);
            if (d === left) nx = 1;
            else if (d === right) nx = -1;
            else ny = -1;
          }
          const s = d < band ? Math.pow(1 - Math.max(d, 0) / band, 2) : 0;
          const i = (y * w + x) * 4;
          img.data[i] = 128 + nx * s * 127;
          img.data[i + 1] = 128 + ny * s * 127;
          img.data[i + 2] = 128;
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      setLens({ map: canvas.toDataURL(), w, h });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, [bends]);

  const c = value / 100;
  const tint = 0.94 * Math.pow(1 - c, 1.25) + 0.05;
  const blur = 1.5 + 16 * Math.pow(1 - c, 0.9);
  const bend = 14 + 34 * c;
  const base = `blur(${blur.toFixed(1)}px) saturate(${(1.2 + 0.6 * c).toFixed(2)}) brightness(${(1 + 0.06 * c).toFixed(2)})`;

  const glass = {
    '--tint': tint.toFixed(3),
    '--rim': (0.12 + 0.78 * c).toFixed(3),
    '--sheen': (0.5 * c).toFixed(3),
    WebkitBackdropFilter: base,
    backdropFilter: bends && lens ? `url(#${filterId}) ${base}` : base,
  } as React.CSSProperties;

  return (
    <div>
      {bends && lens && (
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <filter
            id={filterId}
            x="0"
            y="0"
            width={lens.w}
            height={lens.h}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage href={lens.map} x="0" y="0" width={lens.w} height={lens.h} preserveAspectRatio="none" result="map" />
            {/* Red, green and blue bend by slightly different amounts: a faint prism at the rim. */}
            <feDisplacementMap in="SourceGraphic" in2="map" scale={bend} xChannelSelector="R" yChannelSelector="G" result="dr" />
            <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={bend * 0.9} xChannelSelector="R" yChannelSelector="G" result="dg" />
            <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={bend * 0.8} xChannelSelector="R" yChannelSelector="G" result="db" />
            <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </svg>
      )}

      <div
        className="mac-screen h-[250px] sm:h-[320px]"
        role="img"
        aria-label={`The notch at ${value}% Glass Clarity over a colourful wallpaper`}
      >
        <Wallpaper />
        <MenuBar />
        <div ref={islandRef} className="glass-island w-[min(88%,400px)] px-5 pt-8 pb-5" style={glass}>
          <div className="relative flex items-center gap-3.5">
            <Image
              src={nowPlaying.art}
              alt=""
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-[11px] object-cover shadow-[0_4px_12px_rgb(0_0_0/0.3)]"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">{nowPlaying.title}</p>
              <p className="truncate text-[13px] text-white/75">{nowPlaying.artist}</p>
            </div>
            <div className="bars flex h-6 items-end gap-[3px] text-white/90" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="relative mt-4 flex items-center justify-center gap-9">
            <Prev />
            <Pause className="size-7" />
            <Next />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[520px]">
        <div className="flex items-baseline justify-between">
          <label htmlFor={id} className="text-[15px] font-semibold text-night-label">
            Glass Clarity
          </label>
          <output htmlFor={id} className="text-[15px] text-night-secondary tabular-nums">
            {value}%
          </output>
        </div>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="clarity mt-2"
          style={{ '--fill': `${value}%` } as React.CSSProperties}
        />
        <div className="flex justify-between text-[12px] text-night-secondary">
          <span>Solid</span>
          <span>Clear</span>
        </div>
      </div>
    </div>
  );
}

/** Bold, crisp-edged colour bands, so the glass has edges to bend and colour to carry. */
function Wallpaper() {
  return (
    <svg
      className="absolute inset-0 size-full"
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wp-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a1f5c" />
          <stop offset="1" stopColor="#03081c" />
        </linearGradient>
        <linearGradient id="wp-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2b7bff" />
          <stop offset="0.55" stopColor="#38c8ff" />
          <stop offset="1" stopColor="#7be0ff" />
        </linearGradient>
        <linearGradient id="wp-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff6b3d" />
          <stop offset="0.5" stopColor="#ffa94d" />
          <stop offset="1" stopColor="#ffd36e" />
        </linearGradient>
        <linearGradient id="wp-c" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00a991" />
          <stop offset="1" stopColor="#14d4b4" />
        </linearGradient>
        <linearGradient id="wp-d" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d3bb8" />
          <stop offset="1" stopColor="#1b5cf0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="420" fill="url(#wp-sky)" />
      <path d="M0 40 C180 0 340 120 560 70 S920 -10 1200 60 V420 H0Z" fill="url(#wp-a)" />
      <path d="M0 110 C220 60 400 200 640 130 S1000 70 1200 140 V420 H0Z" fill="url(#wp-b)" />
      <path d="M0 175 C260 130 470 260 720 190 S1040 140 1200 205 V420 H0Z" fill="url(#wp-c)" />
      <path d="M0 240 C240 200 520 320 780 255 S1080 210 1200 265 V420 H0Z" fill="url(#wp-d)" />
      <path d="M0 312 C300 280 560 380 860 320 S1110 290 1200 330 V420 H0Z" fill="#061a52" />
      <path
        d="M0 98 C200 52 380 188 620 120 S990 58 1200 128"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.85"
        strokeWidth="3"
      />
    </svg>
  );
}
