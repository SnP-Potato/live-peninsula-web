'use client';

import { useId, useState } from 'react';
import { MenuBar } from './NotchMocks';
import { Next, Pause, Prev } from './glyphs';

/**
 * The Glass Clarity slider from Settings › Notch Material, working on a
 * mock-up: low is solid black, high lets the wallpaper through.
 */
export default function GlassDemo() {
  const id = useId();
  const [value, setValue] = useState(55);
  const c = value / 100;

  const glass = {
    '--pen-bg': `rgb(0 0 0 / ${(1 - 0.8 * c).toFixed(3)})`,
    backdropFilter: `blur(${(4 + 18 * c).toFixed(1)}px) saturate(${(1 + 0.8 * c).toFixed(2)})`,
    WebkitBackdropFilter: `blur(${(4 + 18 * c).toFixed(1)}px) saturate(${(1 + 0.8 * c).toFixed(2)})`,
    boxShadow: `inset 0 -1px 0 rgb(255 255 255 / ${(0.3 * c).toFixed(3)}), inset 0 0 0 1px rgb(255 255 255 / ${(0.12 * c).toFixed(3)})`,
  } as React.CSSProperties;

  return (
    <div>
      <div
        className="mac-screen mac-screen--dusk h-[240px] sm:h-[300px]"
        role="img"
        aria-label={`The notch at ${value}% Glass Clarity over a colourful wallpaper`}
      >
        {/* Crisp shapes behind the notch, so the glass has something to bend. */}
        <div aria-hidden="true">
          <span className="absolute top-[-70px] left-[calc(50%-150px)] size-[180px] rounded-full bg-[#ffb020]" />
          <span className="absolute top-[-30px] left-[calc(50%+40px)] size-[130px] rounded-full bg-[#00d0ff]" />
          <span className="absolute top-[30px] left-[calc(50%-40px)] size-[90px] rounded-full border-[10px] border-white/90" />
        </div>
        <MenuBar />
        <div
          className="peninsula w-[min(86%,360px)] px-5 pt-8 pb-5 transition-[background-color] duration-150"
          style={glass}
        >
          <div className="flex items-center gap-3.5">
            <div className="art-a size-12 shrink-0 rounded-[11px]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">Low Tide</p>
              <p className="truncate text-[13px] text-white/70">Harbor Lights</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-9">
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
