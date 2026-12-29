import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function config(phase: string): NextConfig {
  return {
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
