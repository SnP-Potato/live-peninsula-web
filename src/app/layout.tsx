import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const description =
  'Live Peninsula puts music, meetings, battery and files in your Mac’s notch. Free for macOS 14.6 or later.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Live Peninsula — A Dynamic Island for your Mac',
    template: '%s — Live Peninsula',
  },
  description,
  applicationName: SITE_NAME,
  openGraph: {
    title: 'Live Peninsula — A Dynamic Island for your Mac',
    description,
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_US',
  },
  twitter: { card: 'summary' },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
