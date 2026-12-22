import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';
// Vercel's comment toolbar is injected on preview deployments only.
const isPreview = process.env.VERCEL_ENV === 'preview';

const allow = (...sources: (string | false)[]) =>
  sources.filter(Boolean).join(' ');

/**
 * Everything the site shows comes from its own origin, so the policy is
 * 'self' almost everywhere. Next.js inlines its bootstrap script and React
 * inlines styles, which is why both keep 'unsafe-inline': per-request nonces
 * would remove it, but they stop every page from being served static.
 */
const csp = [
  "default-src 'self'",
  `script-src ${allow("'self'", "'unsafe-inline'", isDev && "'unsafe-eval'", isPreview && 'https://vercel.live')}`,
  `style-src ${allow("'self'", "'unsafe-inline'", isPreview && 'https://vercel.live')}`,
  `img-src ${allow("'self'", 'data:', 'blob:', isPreview && 'https://vercel.live https://vercel.com')}`,
  `font-src ${allow("'self'", isPreview && 'https://vercel.live https://assets.vercel.com')}`,
  "media-src 'self'",
  `connect-src ${allow("'self'", isPreview && 'https://vercel.live wss://ws-us3.pusher.com')}`,
  `frame-src ${isPreview ? 'https://vercel.live' : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  !isDev && 'upgrade-insecure-requests',
]
  .filter(Boolean)
  .join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // .app is HTTPS-only at the registry; this keeps every other host honest too.
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    // One address for everyone: www goes to the bare domain.
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.livepeninsula.app' }],
        destination: 'https://livepeninsula.app/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
