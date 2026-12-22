import type { Metadata } from 'next';
import { getReleases } from '@/lib/releases';

export const metadata: Metadata = {
  title: 'Releases',
  alternates: { canonical: '/releases' },
};

export default async function ReleasesPage() {
  const releases = await getReleases();

  return (
    <div className="min-h-screen bg-canvas text-label">
      <div className="mx-auto max-w-3xl px-6 pt-[calc(var(--nav-h)+72px)] pb-32 sm:pt-[calc(var(--nav-h)+96px)]">
        <h1
          className="type-display rise text-center"
          style={{ '--i': 0 } as React.CSSProperties}
        >
          Releases
        </h1>

        <div className="mt-16 space-y-4 sm:mt-20">
          {releases.map((release, i) => (
            <article
              key={release.version}
              className="rise rounded-[28px] bg-surface px-6 py-8 sm:px-12 sm:py-12"
              style={{ '--i': i + 1 } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-label">
                  {release.version}
                </span>
                <span className="text-[13px] text-label-tertiary">
                  {release.date}
                </span>
              </div>
              <h2 className="type-title mt-5">{release.title}</h2>
              <ul className="mt-6 divide-y divide-hairline">
                {release.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 text-[17px] leading-snug text-label-secondary first:pt-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
