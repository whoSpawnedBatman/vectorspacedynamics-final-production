import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function config(phase: string): NextConfig {
  return {
    devIndicators: false,
    env: {
      VSD_SHOW_EXAMPLES: String(phase === PHASE_DEVELOPMENT_SERVER ||
        (process.env.VSD_ENV === 'staging' && process.env.VERCEL_ENV !== 'production')),
    },
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  };
}
