import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function config(phase: string): NextConfig {
  return {
    poweredByHeader: false,
    async headers() {
      const isDev = phase === PHASE_DEVELOPMENT_SERVER;
      const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim().toUpperCase() ?? '';
      const hasGa = /^G-[A-Z0-9]{4,20}$/.test(rawGaId);
      const gaScript = hasGa ? ' https://www.googletagmanager.com' : '';
      const gaConnect = hasGa
        ? ' https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://*.analytics.google.com'
        : '';
      const gaImg = hasGa ? ' https://www.google-analytics.com' : '';
      const csp = [
        "default-src 'self'",
        `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}${gaScript}`,
        "style-src 'self' 'unsafe-inline'",
        `img-src 'self' data: blob: https://cdn.prod.website-files.com${gaImg}`,
        "font-src 'self' data: https://fonts.gstatic.com",
        `connect-src 'self'${gaConnect}`,
        "worker-src 'self' blob:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join('; ');
      return [
        {
          source: '/(.*)',
          headers: [
            { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'DENY' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
            { key: 'Content-Security-Policy', value: csp },
          ],
        },
      ];
    },
    async redirects() {
      return [
        { source: '/capabilities/ai-and-automation', destination: '/services/ai-automation', permanent: true },
        { source: '/capabilities/custom-software', destination: '/services/custom-software-development', permanent: true },
        { source: '/capabilities/saas-products', destination: '/services/saas-development', permanent: true },
        { source: '/capabilities/erp-and-crm', destination: '/services/erp-crm', permanent: true },
        { source: '/capabilities/websites-and-digital-platforms', destination: '/services/web-development', permanent: true },
        { source: '/capabilities', destination: '/services', permanent: true },
      ];
    },
    devIndicators: false,
    env: {
      VSD_SHOW_EXAMPLES: String(phase === PHASE_DEVELOPMENT_SERVER ||
        (process.env.VSD_ENV === 'staging' && process.env.VERCEL_ENV !== 'production')),
    },
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  };
}
