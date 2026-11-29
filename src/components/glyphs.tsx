/** Small interface glyphs for the notch mock-ups. They take the text colour. */

type P = { className?: string };

const base = (className?: string) => ({
  className,
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
  fill: 'currentColor',
});

export const Prev = ({ className = 'size-5' }: P) => (
  <svg {...base(className)}>
    <path d="M6 5.5a1 1 0 0 1 2 0v4.6l8.4-5a1 1 0 0 1 1.6.8v12.2a1 1 0 0 1-1.6.8L8 13.9v4.6a1 1 0 0 1-2 0z" />
  </svg>
);

export const Next = ({ className = 'size-5' }: P) => (
  <svg {...base(className)}>
    <path d="M18 5.5a1 1 0 0 0-2 0v4.6l-8.4-5A1 1 0 0 0 6 5.9v12.2a1 1 0 0 0 1.6.8l8.4-5v4.6a1 1 0 0 0 2 0z" />
  </svg>
);

export const Pause = ({ className = 'size-6' }: P) => (
  <svg {...base(className)}>
    <rect x="6" y="4.5" width="4" height="15" rx="1.3" />
    <rect x="14" y="4.5" width="4" height="15" rx="1.3" />
  </svg>
);

export const Heart = ({ className = 'size-5' }: P) => (
  <svg {...base(className)}>
    <path d="M12 20.3c-.3 0-.6-.1-.8-.3C6.3 15.8 3 12.8 3 9.1 3 6.3 5.2 4.2 7.9 4.2c1.6 0 3.1.8 4.1 2.1 1-1.3 2.5-2.1 4.1-2.1 2.7 0 4.9 2.1 4.9 4.9 0 3.7-3.3 6.7-8.2 10.9-.2.2-.5.3-.8.3z" />
  </svg>
);

export const AirPlay = ({ className = 'size-5' }: P) => (
  <svg {...base(className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M7 17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M12 14l5 6H7z" fill="currentColor" stroke="none" />
  </svg>
);

export const LockGlyph = ({ className = 'size-5' }: P) => (
  <svg {...base(className)}>
    <path d="M7 10V7.5a5 5 0 0 1 10 0V10h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10zm2 0h6V7.5a3 3 0 0 0-6 0z" />
  </svg>
);

export const Sun = ({ className = 'size-5' }: P) => (
  <svg {...base(className)}>
    <circle cx="12" cy="12" r="4.2" />
    <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </g>
  </svg>
);

export const Bolt = ({ className = 'size-4' }: P) => (
  <svg {...base(className)}>
    <path d="M13.2 2.5 5.5 13.1a.6.6 0 0 0 .5 1h5.2l-1.4 7.2a.3.3 0 0 0 .6.2l7.7-10.6a.6.6 0 0 0-.5-1h-5.2l1.4-7.2a.3.3 0 0 0-.6-.2z" />
  </svg>
);
