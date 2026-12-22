'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { label: 'Overview', href: '/' },
  { label: 'Releases', href: '/releases' },
  { label: 'FAQ', href: '/faq' },
  // /issues redirects to GitHub, so it gets a plain anchor instead of <Link>.
  { label: 'Issues', href: '/issues', external: true },
];

/** Apple's product "local nav": the name on the left, pages and one action on the right. */
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // A route change closes the phone menu.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#content"
        className="sr-only z-50 rounded-full bg-white px-4 py-2 text-[14px] text-label shadow focus:not-sr-only focus:absolute focus:top-2 focus:left-4"
      >
        Skip to content
      </a>

      <div className="material border-b border-black/10 bg-white/80 backdrop-blur-xl backdrop-saturate-150">
        <nav
          aria-label="Primary"
          className="wrap flex h-[var(--nav-h)] items-center justify-between"
        >
          <Link
            href="/"
            className="flex items-center gap-2 text-[19px] font-semibold tracking-[-0.01em] text-label no-underline sm:text-[21px]"
          >
            <Image
              src="/imgs/image-wave.png"
              alt=""
              width={28}
              height={28}
              className="size-7"
            />
            Live Peninsula
          </Link>

          <div className="flex items-center gap-1">
            <ul className="mr-3 hidden items-center gap-6 md:flex">
              {links.map((item) => (
                <li key={item.href}>
                  <NavLink item={item} current={isCurrent(item.href)} />
                </li>
              ))}
            </ul>

            <a
              href="/api/download"
              className="pressable inline-flex min-h-[30px] items-center rounded-full bg-action px-3.5 text-[12px] font-normal text-white no-underline hover:bg-action-hover"
            >
              Download
            </a>

            <button
              type="button"
              aria-expanded={open}
              aria-controls="nav-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
              className="-mr-2 ml-1 flex size-11 items-center justify-center rounded-full text-label md:hidden"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
                className={`transition-transform duration-500 ease-(--spring) ${open ? 'rotate-180' : ''}`}
              >
                <path
                  d="M3 6l5 5 5-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Phone menu: drops down from the bar. */}
      <div
        id="nav-menu"
        inert={!open}
        className={`material grid border-b border-black/10 bg-white/95 backdrop-blur-xl transition-[grid-template-rows,opacity] duration-500 ease-(--spring) md:hidden ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] border-transparent opacity-0'
        }`}
      >
        <ul className="wrap overflow-hidden">
          {links.map((item) => (
            <li key={item.href} className="border-b border-black/5 last:border-0">
              <NavLink
                item={item}
                current={isCurrent(item.href)}
                className="flex min-h-12 items-center text-[17px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function NavLink({
  item,
  current,
  className = 'text-[12px]',
}: {
  item: (typeof links)[number];
  current: boolean;
  className?: string;
}) {
  const cls = `${className} no-underline transition-colors duration-200 ${
    current ? 'text-label' : 'text-label/70 hover:text-label'
  }`;

  return item.external ? (
    <a href={item.href} className={cls}>
      {item.label}
    </a>
  ) : (
    <Link href={item.href} aria-current={current ? 'page' : undefined} className={cls}>
      {item.label}
    </Link>
  );
}
