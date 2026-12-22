import type { Metadata } from 'next';

// The FAQ page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'FAQ',
  alternates: { canonical: '/faq' },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
