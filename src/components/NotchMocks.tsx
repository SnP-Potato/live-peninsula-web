/* Pictures of the app's own screens. The Now Playing card is a real capture
   of Live Peninsula; the Lock Screen can't be captured on macOS, so its card
   is drawn to match, with the same song. The rest is sample data. */

import Image from 'next/image';
import { AirPlay, Bolt, Heart, LockGlyph, Next, Pause, Prev, Sun } from './glyphs';

/** The song playing when the real Now Playing card was captured. */
export const nowPlaying = {
  title: 'Young Dumb & Broke',
  artist: 'Khalid',
  art: '/imgs/now-playing-art.jpg',
  at: '1:02',
  left: '-2:20',
  fill: '31%',
};

export function MenuBar() {
  return (
    <div className="menu-bar" aria-hidden="true">
      <span className="flex gap-4">
        <b className="font-semibold">Finder</b>
        <span>File</span>
        <span className="hidden sm:inline">Edit</span>
        <span className="hidden sm:inline">View</span>
        <span className="hidden lg:inline">Go</span>
        <span className="hidden lg:inline">Window</span>
      </span>
      <span className="tabular-nums">Wed 10:24</span>
    </div>
  );
}

export function TrackInfo({ size = 'lg', bars = 'text-[#8fc1ff]' }: { size?: 'lg' | 'sm'; bars?: string }) {
  const px = size === 'lg' ? 56 : 44;
  return (
    <div className="flex items-center gap-3.5">
      <Image
        src={nowPlaying.art}
        alt=""
        width={px}
        height={px}
        className={`shrink-0 object-cover shadow-[0_4px_12px_rgb(0_0_0/0.3)] ${size === 'lg' ? 'size-14 rounded-[12px]' : 'size-11 rounded-[10px]'}`}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold tracking-[-0.01em]">{nowPlaying.title}</p>
        <p className="truncate text-[13px] text-white/60">{nowPlaying.artist}</p>
      </div>
      <div className={`bars flex h-6 items-end gap-[3px] ${bars}`} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function Progress({ at = nowPlaying.at, left = nowPlaying.left, fill = nowPlaying.fill }) {
  return (
    <div className="mt-4 flex items-center gap-2.5 text-[11px] text-white/55 tabular-nums">
      <span>{at}</span>
      <div className="h-1 flex-1 rounded-full bg-white/20">
        <div className="h-full rounded-full bg-white/90" style={{ width: fill }} />
      </div>
      <span>{left}</span>
    </div>
  );
}

/** The real notch, captured from Live Peninsula, opened into the music card. */
export function NowPlayingScreen() {
  return (
    <div className="mac-screen h-[220px] sm:h-[360px]">
      <MenuBar />
      <Image
        src="/imgs/notch-music-card.png"
        alt={`Live Peninsula's notch opened into the music card, playing ${nowPlaying.title} by ${nowPlaying.artist}, with progress and playback controls`}
        width={540}
        height={175}
        sizes="(max-width: 767px) 100vw, 640px"
        className="absolute top-0 left-1/2 z-[2] w-full max-w-[640px] -translate-x-1/2"
      />
    </div>
  );
}

/** The Lock Screen music card, drawn to match the app: gold border, Heart and AirPlay. */
export function LockScreenPanel() {
  return (
    <div
      className="mac-screen mac-screen--dusk loop-host flex h-[300px] flex-col items-center px-5 pt-7 pb-5 text-white sm:h-[360px] sm:pt-9"
      role="img"
      aria-label={`The Mac Lock Screen with a music card for ${nowPlaying.title}, with a gold border, a Heart button and an AirPlay button`}
    >
      <p className="text-[14px] font-semibold text-white/85">Wednesday, November 25</p>
      <p className="mt-0.5 text-[64px] leading-none font-semibold tracking-[-0.02em] tabular-nums sm:text-[76px]">
        10:24
      </p>
      <div className="mt-auto w-full max-w-[300px] rounded-[22px] border border-[#e3c27a]/90 bg-black/35 p-4 backdrop-blur-xl">
        <TrackInfo size="sm" />
        <Progress />
        <div className="mt-3 flex items-center justify-between px-1 text-white">
          <Heart className="size-5 text-[#ff5a6e]" />
          <Prev />
          <Pause />
          <Next />
          <AirPlay className="size-5 text-white/80" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Small pictures for the highlight tiles ---------- */

const files = [
  { icon: '/icons/pdf2.svg', name: 'Brief.pdf' },
  { icon: '/icons/zip.svg', name: 'Assets.zip' },
  { icon: '/icons/image.svg', name: 'Cover.png' },
];

export function TrayMini() {
  return (
    <div className="rounded-[20px] bg-black px-4 pt-3 pb-4 text-white" aria-hidden="true">
      <div className="flex items-center justify-between text-[11px] font-medium text-white/55">
        <span>Tray</span>
        <span>3 files</span>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {files.map((f) => (
          <li
            key={f.name}
            className="flex flex-col items-center gap-1.5 rounded-xl bg-white/10 px-1 py-2.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.icon} alt="" width={28} height={28} className="size-7" />
            <span className="w-full truncate text-center text-[11px] text-white/80">{f.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const days = [
  { d: 'Mon', n: 23 },
  { d: 'Tue', n: 24 },
  { d: 'Wed', n: 25, on: true },
  { d: 'Thu', n: 26 },
  { d: 'Fri', n: 27 },
];

const events = [
  { title: 'Design review', time: '10:00 – 11:00', place: 'Room 4', color: '#ff3b30' },
  { title: 'Lunch with Mina', time: '12:30 – 13:30', place: 'Café Harbor', color: '#34c759' },
];

export function CalendarMini() {
  return (
    <div aria-hidden="true">
      <ul className="flex justify-between px-1">
        {days.map((day) => (
          <li
            key={day.n}
            className={`flex w-10 flex-col items-center rounded-xl py-1 ${day.on ? 'bg-[#ff3b30] text-white' : 'text-label-secondary'}`}
          >
            <span className="text-[10px] font-medium uppercase">{day.d}</span>
            <span className="text-[15px] font-semibold tabular-nums">{day.n}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-2.5 space-y-1.5">
        {events.map((e) => (
          <li key={e.title} className="flex gap-2.5 rounded-xl bg-white px-3 py-2">
            <span className="w-[3px] shrink-0 rounded-full" style={{ background: e.color }} />
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-label">{e.title}</span>
              <span className="block truncate text-[11px] text-label-secondary tabular-nums">
                {e.time} · {e.place}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FocusMini() {
  return (
    <div className="flex items-center justify-center" aria-hidden="true">
      <div className="relative size-[112px]">
        <svg className="size-full -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="40" fill="none" stroke="#e5e5ea" strokeWidth="7" />
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="#ff9500"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="251.3"
            strokeDashoffset="70"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[22px] font-semibold tracking-[-0.02em] text-label tabular-nums">
            18:42
          </span>
          <span className="text-[11px] font-medium text-label-secondary">Focus</span>
        </div>
      </div>
    </div>
  );
}

const pods = [
  { label: 'Left', value: 84, color: '#34c759' },
  { label: 'Right', value: 82, color: '#34c759' },
  { label: 'Case', value: 47, color: '#ff9f0a' },
];

export function AirPodsMini() {
  return (
    <ul className="flex items-center justify-around" aria-hidden="true">
      {pods.map((p) => (
        <li key={p.label} className="flex flex-col items-center gap-1.5">
          <div className="relative size-16">
            <svg className="size-full -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="27" fill="none" stroke="#e5e5ea" strokeWidth="5" />
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke={p.color}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="169.6"
                strokeDashoffset={169.6 * (1 - p.value / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[13px] font-semibold text-label tabular-nums">
              {p.value}%
            </span>
          </div>
          <span className="text-[12px] text-label-secondary">{p.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function ChargingMini() {
  return (
    <div className="relative h-[92px] overflow-hidden rounded-[18px] bg-[#0a1a4a]" aria-hidden="true">
      <div className="peninsula flex h-10 w-[min(88%,260px)] items-center justify-between px-4 [--pen-r:20px]">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold">
          <Bolt className="charge-pulse size-4 text-[#30d158]" />
          Charging
        </span>
        <span className="flex items-center gap-1.5 text-[13px] font-semibold tabular-nums">
          77%
          <span className="relative inline-flex h-3.5 w-7 rounded-[4px] border border-white/50 p-[2px]">
            <span className="h-full w-[77%] rounded-[2px] bg-[#30d158]" />
          </span>
        </span>
      </div>
    </div>
  );
}

export function LockBrightnessMini() {
  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-label shadow-[0_1px_3px_rgb(0_0_0/0.08)]">
        <LockGlyph className="size-6" />
      </span>
      <div className="flex flex-1 items-center gap-3 rounded-full bg-white px-4 py-3.5 shadow-[0_1px_3px_rgb(0_0_0/0.08)]">
        <Sun className="size-5 text-[#ff9f0a]" />
        <div className="h-1.5 flex-1 rounded-full bg-[#e5e5ea]">
          <div className="h-full w-[62%] rounded-full bg-label" />
        </div>
      </div>
    </div>
  );
}
