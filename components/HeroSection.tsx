'use client';

import { motion } from 'motion/react';
import { Sparkle } from 'lucide-react';
import HeroBrandMarquee from '@/components/HeroBrandMarquee';

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Vector Space Dynamics introduction"
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-center bg-[#05051B] text-white"
    >
      {/* Original Curved Orbital Horizon Gradient (Electric Sky-Blue -> Pearlescent Lavender -> Radiant Orchid-Violet over Deep Midnight Indigo) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Layer 1: Exact convex planetary-limb radial ellipse (deep indigo interior -> royal cobalt -> luminous pearl-violet rim -> velvet midnight sky above) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 118% 124% at 16% 128%, #04041A 0%, #0A0B34 30%, #1B2072 56%, #2F3BA6 74%, #525ED6 86%, #A392F5 94.5%, #D8BAFF 97.2%, #A855F7 100.5%, #3B1A82 106%, #110B3C 114%, #060520 126%)',
          }}
        />

        {/* Layer 2: Horizontal color-temperature modulation (Electric Sky-Blue on left crest -> Pearlescent Lilac center -> Radiant Orchid-Violet on right limb) */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 52% 48% at 14% 12%, rgba(108, 174, 255, 0.92) 0%, rgba(82, 134, 255, 0.62) 38%, rgba(52, 78, 212, 0.24) 66%, transparent 86%)',
              'radial-gradient(ellipse 40% 26% at 32% 8%, rgba(154, 198, 255, 0.68) 0%, rgba(132, 162, 255, 0.28) 52%, transparent 82%)',
              'radial-gradient(ellipse 44% 28% at 88% 36%, rgba(186, 94, 255, 0.68) 0%, rgba(142, 60, 232, 0.34) 48%, transparent 82%)',
              'radial-gradient(ellipse 48% 34% at 96% 48%, rgba(106, 46, 206, 0.48) 0%, rgba(44, 22, 118, 0.24) 55%, transparent 84%)',
            ].join(', '),
          }}
        />

        {/* Layer 3: Upper-right velvet cosmic shadow & bottom obsidian-indigo depth framing */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 54% 38% at 94% 2%, rgba(5, 5, 26, 0.95) 0%, rgba(11, 9, 44, 0.72) 44%, rgba(18, 12, 62, 0.22) 68%, transparent 86%)',
              'radial-gradient(ellipse 46% 36% at 6% 96%, rgba(4, 4, 22, 0.95) 0%, rgba(7, 7, 34, 0.65) 52%, transparent 84%)',
              'radial-gradient(ellipse 48% 36% at 94% 96%, rgba(4, 4, 22, 0.95) 0%, rgba(7, 7, 34, 0.65) 52%, transparent 84%)',
              'linear-gradient(180deg, transparent 56%, rgba(5, 5, 26, 0.74) 84%, #040417 100%)',
            ].join(', '),
          }}
        />
      </div>

      {/* Centered Editorial Hero Stack matching reference layout, spacing, and typography */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-[clamp(6rem,12svh,8rem)] pb-[clamp(4rem,8svh,6rem)] flex flex-col items-center text-center font-hero">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center w-full"
        >
          {/* Centered Frosted-White Squircle Icon Badge using original VSD Sparkle mark */}
          <div
            aria-hidden="true"
            className="w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-[16px] sm:rounded-[18px] bg-[#F8F9FD]/95 border border-white/80 shadow-[0_12px_32px_rgba(4,4,26,0.34),0_2px_6px_rgba(4,4,26,0.18)] flex items-center justify-center mb-[26px] sm:mb-[30px]"
          >
            <Sparkle
              className="w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] text-[#070816] stroke-[1.75]"
              aria-hidden="true"
            />
          </div>

          {/* Primary Single-Line Display Headline */}
          <h1 className="font-hero font-medium text-[clamp(2.35rem,4.35vw,4.15rem)] leading-[1.08] tracking-[-0.032em] text-white text-balance mb-[14px] sm:mb-[16px]">
            Make ambitious ideas work.
          </h1>

          {/* Supporting Single-Line Subtitle on Desktop, Balanced on Mobile */}
          <p className="font-hero font-medium text-[clamp(0.92rem,1.08vw,1.05rem)] leading-[1.5] tracking-[-0.012em] text-white/92 max-w-[min(92vw,720px)] lg:max-w-none lg:whitespace-nowrap text-balance mb-[30px] sm:mb-[34px]">
            We build AI and software that solve complex problems, simplify operations, and scale with your business.
          </p>

          {/* Single Centered Pure-White Pill CTA */}
          <a
            href="#philosophy"
            className="inline-flex items-center justify-center h-[44px] sm:h-[46px] px-7 sm:px-8 rounded-full bg-white hover:bg-white/92 text-[#070816] text-[13.5px] sm:text-[14px] font-medium tracking-[-0.01em] shadow-[0_8px_24px_rgba(4,4,26,0.28)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            Explore Our Work
          </a>

          {/* Trusted By Top Teams + Original VSD Partner Logos */}
          <div className="w-full mt-[64px] sm:mt-[76px] lg:mt-[84px] flex flex-col items-center">
            <p className="font-hero text-[13px] sm:text-[13.5px] font-medium tracking-[-0.005em] text-white/75 mb-[26px] sm:mb-[30px]">
              Trusted by top teams
            </p>
            <HeroBrandMarquee />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
