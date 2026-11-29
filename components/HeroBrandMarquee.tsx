'use client';

import { motion, useReducedMotion } from 'motion/react';

interface PartnerBrand {
  id: string;
  name: string;
  render: () => React.ReactNode;
}

const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'northstar',
    name: 'Northstar Flight Operations',
    render: () => (
      <span className="inline-flex flex-col items-center leading-none">
        <span className="font-sans text-[12px] sm:text-[13px] font-semibold tracking-[0.22em] uppercase">
          NORTHSTAR
        </span>
        <span className="font-mono text-[6.5px] tracking-[0.34em] uppercase opacity-65 mt-1">
          FLIGHT OPS
        </span>
      </span>
    ),
  },
  {
    id: 'meridian',
    name: 'Meridian Industrial',
    render: () => (
      <span className="font-serif italic font-normal text-[20px] sm:text-[22px] tracking-[-0.01em] leading-none">
        Meridian
      </span>
    ),
  },
  {
    id: 'orbital-sensing',
    name: 'Orbital Sensing Consortium',
    render: () => (
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-current/60 font-mono text-[8px] font-medium tracking-[0.06em]"
        >
          OS
        </span>
        <span className="inline-flex flex-col leading-none">
          <span className="font-sans text-[10.5px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase">
            ORBITAL
          </span>
          <span className="font-sans text-[7.5px] font-normal tracking-[0.24em] uppercase opacity-65 mt-0.5">
            SENSING
          </span>
        </span>
      </span>
    ),
  },
  {
    id: 'helios-labs',
    name: 'Helios Labs',
    render: () => (
      <span className="inline-flex items-baseline gap-1 font-mono text-[12px] sm:text-[13px] font-medium tracking-[0.2em] uppercase leading-none">
        <span>HELIOS</span>
        <span className="text-[9px] opacity-60 tracking-[0.14em]">LABS</span>
      </span>
    ),
  },
  {
    id: 'kestrel',
    name: 'Kestrel Dynamics',
    render: () => (
      <span className="inline-flex flex-col items-start leading-none">
        <span className="font-sans text-[14px] sm:text-[15px] font-bold tracking-[0.14em] uppercase">
          KESTREL
        </span>
        <span className="font-sans text-[6.5px] font-medium tracking-[0.32em] uppercase opacity-60 mt-0.5">
          DYNAMICS
        </span>
      </span>
    ),
  },
  {
    id: 'aether',
    name: 'Aether Systems',
    render: () => (
      <span className="font-serif font-normal text-[18px] sm:text-[19px] tracking-[0.08em] uppercase leading-none">
        AETHER
      </span>
    ),
  },
];

export default function HeroBrandMarquee() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-label="Partner organizations and clients"
      className="w-full max-w-[1040px] mx-auto overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <motion.div
        className="flex w-max items-center"
        animate={prefersReducedMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{
          duration: 28,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {[0, 1].map((trackIndex) => (
          <ul
            key={trackIndex}
            aria-hidden={trackIndex === 1}
            style={{ gap: '4.5rem', paddingRight: '4.5rem' }}
            className="flex items-center shrink-0"
          >
            {PARTNER_BRANDS.map((brand) => (
              <li
                key={`${trackIndex}-${brand.id}`}
                aria-label={trackIndex === 0 ? brand.name : undefined}
                className="inline-flex items-center shrink-0 opacity-90 whitespace-nowrap"
              >
                {brand.render()}
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
