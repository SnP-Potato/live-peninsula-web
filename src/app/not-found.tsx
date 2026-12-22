import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
};

const rise = (i: number) => ({ '--i': i }) as React.CSSProperties;

/** Answers "where am I, and how do I get back?" for any address that misses. */
export default function NotFound() {
  return (
    <div className="bg-canvas text-label">
      <div className="wrap flex min-h-[100svh] flex-col items-center justify-center pt-[var(--nav-h)] pb-24 text-center">
        <p className="type-eyebrow rise text-label-tertiary" style={rise(0)}>
          404
        </p>
        <h1 className="type-headline rise mt-3 max-w-[720px]" style={rise(1)}>
          The page you’re looking for can’t be found.
        </h1>
        <p
          className="type-lead rise mx-auto mt-5 max-w-[560px]"
          style={rise(2)}
        >
          It may have moved, or the address may be mistyped.
        </p>
        <div
          className="rise mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-7"
          style={rise(3)}
        >
          <Link href="/" className="btn btn-primary w-full sm:w-auto">
            Go to Overview
          </Link>
          <Link href="/releases" className="link-more">
            See the latest release <span aria-hidden="true">›</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
