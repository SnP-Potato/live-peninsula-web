import Link from 'next/link';

const links = [
  { label: 'Overview', href: '/' },
  { label: 'Releases', href: '/releases' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Issues', href: '/issues', external: true },
];

export default function SiteFooter() {
  return (
    <footer className="bg-surface pb-10 text-[12px] leading-[1.5] text-label-secondary">
      <div className="wrap border-t border-hairline pt-6">
        <p>
          Thanks to Park Joo-yeon for the app design, Koo Geon-mo for advice and
          feedback during development, and Kim Seung-woo for building the
          website.
        </p>
        <p className="mt-3">
          Apple, Mac, macOS, AirPods, AirDrop and Dynamic Island are trademarks
          of Apple Inc. Other product names and logos are trademarks of their
          owners. Live Peninsula is an independent app and is not made by Apple.
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 Live Peninsula. Free to download.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {links.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-label-secondary no-underline hover:text-label hover:underline sm:min-h-0"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-label-secondary no-underline hover:text-label hover:underline sm:min-h-0"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
