import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HeroFilm from '@/components/HeroFilm';
import GlassDemo from '@/components/GlassDemo';
import {
  AirPodsMini,
  CalendarMini,
  ChargingMini,
  FocusMini,
  LockBrightnessMini,
  LockScreenPanel,
  NowPlayingScreen,
  TrayMini,
} from '@/components/NotchMocks';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const highlights = [
  {
    title: 'File Tray',
    body: 'Drag a file to the notch and the Tray opens to hold it, ready for AirDrop.',
    picture: <TrayMini />,
  },
  {
    title: 'Calendar',
    body: 'Swipe through the week and see each event’s time and place.',
    picture: <CalendarMini />,
  },
  {
    title: 'Focus Timer',
    body: 'A Pomodoro timer that waits at the edge of your view.',
    picture: <FocusMini />,
  },
  {
    title: 'AirPods',
    body: 'Battery for each bud and the case, in coloured rings.',
    picture: <AirPodsMini />,
  },
  {
    title: 'Charging',
    body: 'Plug in and a Live Activity shows the charge level.',
    picture: <ChargingMini />,
  },
  {
    title: 'Lock and Brightness',
    body: 'Lock your Mac or set the display brightness from the notch.',
    picture: <LockBrightnessMini />,
  },
];

const rise = (i: number) => ({ '--i': i }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      {/* Hero: the real recording leads. */}
      <section
        aria-labelledby="hero-title"
        className="flex min-h-svh flex-col pt-[calc(var(--nav-h)+44px)] pb-10 sm:pt-[calc(var(--nav-h)+64px)]"
      >
        <div className="wrap flex flex-1 flex-col text-center">
          <p
            className="type-eyebrow rise flex items-center justify-center gap-2 text-label"
            style={rise(0)}
          >
            <Image
              src="/imgs/image-wave.png"
              alt=""
              width={32}
              height={32}
              priority
              className="size-8"
            />
            Live Peninsula
          </p>
          <h1 id="hero-title" className="type-display rise mt-4" style={rise(1)}>
            A Dynamic Island for your Mac.
          </h1>
          <p className="type-lead rise mx-auto mt-5 max-w-[640px]" style={rise(2)}>
            Music, meetings, battery and files open out of the notch, then tuck
            back in when you’re done.
          </p>
          <div
            className="rise mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7"
            style={rise(3)}
          >
            <a href="/api/download" className="btn btn-primary w-full sm:w-auto">
              Download for Mac
            </a>
            <Link href="/releases" className="link-more">
              See what’s new in 2.0 <span aria-hidden="true">›</span>
            </Link>
          </div>
          <p className="rise mt-4 text-[14px] text-label-secondary" style={rise(4)}>
            Free · macOS 14.6 or later · Works with or without a notch
          </p>

          <div className="rise mt-auto pt-12" style={rise(5)}>
            <HeroFilm />
          </div>
        </div>
      </section>

      {/* Now Playing */}
      <section aria-labelledby="music-title" className="screen-section bg-surface">
        <div className="wrap">
          <p className="type-eyebrow text-[#c4183a]">Now Playing</p>
          <h2 id="music-title" className="type-headline mt-3 max-w-[760px]">
            Your music, one glance up.
          </h2>
          <p className="type-lead mt-5 max-w-[680px]">
            <strong>Album art, progress and controls sit in the notch.</strong>{' '}
            Lock your Mac and the same song waits on the Lock Screen, with Heart
            and AirPlay one click away.
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-label-secondary">
            <span className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/applemusic.svg" alt="" width={22} height={22} className="size-[22px]" />
              Apple Music
            </span>
            <span className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/spotify.svg" alt="" width={22} height={22} className="size-[22px]" />
              Spotify
            </span>
            <span className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/youtube.svg" alt="" width={24} height={17} className="h-[17px] w-6" />
              YouTube
            </span>
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-12">
            <div className="md:col-span-7">
              <NowPlayingScreen />
            </div>
            <div className="md:col-span-5">
              <LockScreenPanel />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section aria-labelledby="more-title" className="screen-section">
        <div className="wrap">
          <h2 id="more-title" className="type-headline">
            Six more things the notch can hold.
          </h2>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <li
                key={h.title}
                className="tile loop-host flex min-h-[240px] flex-col rounded-[28px] bg-surface p-6 sm:p-7"
              >
                <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-label">
                  {h.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-snug text-label-secondary">{h.body}</p>
                <div className="mt-auto pt-5">{h.picture}</div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-label-secondary">
            Coming soon: Weather and Shortcuts.
          </p>
        </div>
      </section>

      {/* Notch Material: the one dark band, and the page's hands-on moment. */}
      <section aria-labelledby="glass-title" className="screen-section night bg-night text-night-label">
        <div className="wrap">
          <p className="type-eyebrow text-[#2997ff]">Notch Material</p>
          <h2 id="glass-title" className="type-headline mt-3 max-w-[760px]">
            Solid black or clear glass. Slide to choose.
          </h2>
          <p className="type-lead mt-5 max-w-[680px]">
            <strong>Version 2.0 puts the notch’s Liquid Glass on one Glass Clarity slider</strong>{' '}
            in Settings, under Notch Material. Try it here.
          </p>
          <div className="mt-10">
            <GlassDemo />
          </div>
        </div>
      </section>

      {/* Close */}
      <section
        aria-labelledby="get-title"
        className="bg-surface pt-28 pb-24 sm:pt-36 sm:pb-28"
      >
        <div className="wrap text-center">
          <Image
            src="/imgs/image-wave.png"
            alt="Live Peninsula app icon"
            width={112}
            height={112}
            className="mx-auto size-24 sm:size-28"
          />
          <h2 id="get-title" className="type-headline mt-6">
            Free on every Mac.
          </h2>
          <p className="type-lead mx-auto mt-5 max-w-[620px]">
            Notch or no notch, built-in display or external monitor. Needs macOS
            14.6 or later.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
            <a href="/api/download" className="btn btn-primary w-full sm:w-auto">
              Download for Mac
            </a>
            <Link href="/faq" className="link-more">
              Read the FAQ <span aria-hidden="true">›</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
