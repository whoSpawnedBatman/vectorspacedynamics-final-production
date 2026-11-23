'use client';

import { useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Plus } from 'lucide-react';

interface StatementLine {
  id: string;
  text: string;
  isAccentSerif?: boolean;
}

const STATEMENT_LINES: StatementLine[] = [
  { id: 'line-1', text: 'We build practical technology and' },
  { id: 'line-2', text: 'AI solutions for complex problems—' },
  {
    id: 'line-3',
    text: 'and keep exploring what comes next.',
    isAccentSerif: true,
  },
];

interface CharToken {
  char: string;
  globalIndex: number;
  isAccent: boolean;
}

interface WordToken {
  wordIndex: number;
  chars: CharToken[];
  trailingSpaceIndex: number | null;
}

interface ParsedLine {
  id: string;
  isAccentSerif: boolean;
  words: WordToken[];
}

function parseLines(lines: StatementLine[]): {
  parsed: ParsedLine[];
  totalChars: number;
} {
  let cursor = 0;
  const parsed: ParsedLine[] = lines.map((line) => {
    const rawWords = line.text.split(' ');
    const words: WordToken[] = rawWords.map((word, wIdx) => {
      const chars: CharToken[] = Array.from(word).map((ch) => ({
        char: ch,
        globalIndex: cursor++,
        isAccent: Boolean(line.isAccentSerif),
      }));
      const hasTrailingSpace = wIdx < rawWords.length - 1;
      const trailingSpaceIndex = hasTrailingSpace ? cursor++ : null;
      return {
        wordIndex: wIdx,
        chars,
        trailingSpaceIndex,
      };
    });
    return {
      id: line.id,
      isAccentSerif: Boolean(line.isAccentSerif),
      words,
    };
  });
  return { parsed, totalChars: cursor };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const { parsed, totalChars } = useMemo(() => parseLines(STATEMENT_LINES), []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 32,
    mass: 0.25,
  });

  // Subtle atmospheric rim intensification along the lunar dome as letters illuminate
  const rimGlowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.55, 0.8, 1]);

  const paintCharacters = (progress: number, instantFull: boolean) => {
    const startWindow = 0.03;
    const endWindow = 0.87;
    const span = endWindow - startWindow;
    const revealBand = 0.05;
    const shineSigma = 0.026;

    for (let i = 0; i < totalChars; i++) {
      const el = charRefs.current[i];
      if (!el) continue;

      const isAccent = el.dataset.accent === '1';

      if (instantFull) {
        el.style.opacity = '1';
        el.style.color = isAccent ? '#E2DCFF' : '#FFFFFF';
        el.style.textShadow = 'none';
        el.style.filter = 'none';
        continue;
      }

      const charThreshold =
        startWindow + (i / Math.max(totalChars - 1, 1)) * span;
      const lit = clamp(
        (progress - (charThreshold - revealBand)) / revealBand,
        0,
        1
      );

      // Gaussian specular shine wave sweeping across each character as scroll passes it
      const dist = (progress - charThreshold) / shineSigma;
      const shine = progress > 0.005 ? Math.exp(-(dist * dist)) : 0;

      const opacity = 0.2 + lit * 0.8;
      el.style.opacity = opacity.toFixed(3);

      if (shine > 0.04) {
        if (isAccent) {
          el.style.color = shine > 0.35 ? '#FFFFFF' : '#EBE5FF';
          el.style.textShadow = `0 0 ${(24 * shine).toFixed(1)}px rgba(196, 181, 253, ${(0.95 * shine).toFixed(2)}), 0 0 ${(10 * shine).toFixed(1)}px rgba(255, 255, 255, ${(0.95 * shine).toFixed(2)})`;
        } else {
          el.style.color = '#FFFFFF';
          el.style.textShadow = `0 0 ${(22 * shine).toFixed(1)}px rgba(191, 219, 254, ${(0.9 * shine).toFixed(2)}), 0 0 ${(8 * shine).toFixed(1)}px rgba(255, 255, 255, ${(0.98 * shine).toFixed(2)})`;
        }
      } else {
        el.style.color = isAccent ? '#E2DCFF' : '#FFFFFF';
        el.style.textShadow = 'none';
      }
    }
  };

  useEffect(() => {
    paintCharacters(smoothProgress.get(), Boolean(prefersReducedMotion));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    paintCharacters(latest, Boolean(prefersReducedMotion));
  });

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative w-full h-[300svh] bg-[#161B3F]"
    >
      {/* Sticky full-viewport stage: holds while letters shine, then releases cleanly into body scroll */}
      <div className="sticky top-0 h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#191E45] text-white select-none">
        {/* Base vertical twilight-indigo gradient (periwinkle sky -> misty slate -> deep midnight navy) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #6E82F6 0%, #6374D8 22%, #474F8E 48%, #252954 74%, #101435 100%)',
          }}
        />

        {/* Volumetric ethereal cloud-mesh light fields matching the soft painterly atmospheric plumes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 46% 36% at 32% 6%, rgba(204, 214, 255, 0.72) 0%, rgba(164, 178, 250, 0.34) 48%, transparent 78%)',
              'radial-gradient(ellipse 42% 38% at 54% 16%, rgba(190, 198, 248, 0.56) 0%, rgba(138, 150, 232, 0.22) 52%, transparent 80%)',
              'radial-gradient(ellipse 38% 34% at 4% 22%, rgba(92, 118, 248, 0.78) 0%, rgba(78, 102, 232, 0.32) 55%, transparent 82%)',
              'radial-gradient(ellipse 36% 30% at 74% 8%, rgba(112, 110, 244, 0.76) 0%, rgba(98, 96, 224, 0.28) 54%, transparent 80%)',
              'radial-gradient(ellipse 44% 38% at 96% 24%, rgba(188, 184, 242, 0.58) 0%, rgba(136, 136, 212, 0.24) 52%, transparent 82%)',
              'radial-gradient(ellipse 48% 42% at 6% 94%, rgba(6, 12, 54, 0.92) 0%, rgba(12, 20, 68, 0.56) 52%, transparent 84%)',
              'radial-gradient(ellipse 46% 40% at 94% 92%, rgba(20, 18, 48, 0.88) 0%, rgba(30, 28, 62, 0.45) 54%, transparent 84%)',
            ].join(', '),
          }}
        />

        {/* Soft diagonal atmospheric mist veil for seamless painterly diffusion */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 44% 34% at 42% 24%, rgba(198, 206, 252, 0.34) 0%, rgba(198, 206, 252, 0.12) 45%, transparent 78%)',
              'radial-gradient(ellipse 40% 34% at 86% 34%, rgba(176, 174, 236, 0.3) 0%, rgba(176, 174, 236, 0.1) 46%, transparent 78%)',
              'radial-gradient(ellipse 48% 36% at 18% 58%, rgba(56, 68, 148, 0.38) 0%, rgba(56, 68, 148, 0.12) 48%, transparent 80%)',
            ].join(', '),
          }}
        />

        {/* Delicate top-edge depth transition from the obsidian hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/15"
        />

        {/* Top-Right Architectural Framing Corner, Crosshair & Micro-Note */}
        <div className="pointer-events-none absolute top-[clamp(4rem,8.5svh,5.5rem)] right-[clamp(1.25rem,4.5vw,5rem)] z-20 flex items-start gap-3 sm:gap-4">
          {/* L-shaped architectural corner bracket */}
          <span
            aria-hidden="true"
            className="hidden sm:block w-4 h-4 border-t border-l border-white/45 -mt-1.5"
          />
          <p className="font-sans text-[8.5px] sm:text-[10px] font-medium tracking-[0.17em] leading-[1.68] text-white/90 uppercase text-center">
            <span className="block">GROUNDED ENGINEERING</span>
            <span className="block">DESIGNED TO SCALE</span>
            <span className="block">YOUR OPERATIONS.</span>
          </p>
        </div>

        {/* Far Top-Right Faint Registration Crosshair */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:flex absolute top-[clamp(3.6rem,7.8svh,5rem)] right-[clamp(0.9rem,1.9vw,2rem)] z-20 text-white/45"
        >
          <Plus className="w-3.5 h-3.5 stroke-[1.15]" />
        </div>

        {/* Center Editorial Composition: 3-Line Illuminated Statement */}
        <div className="relative z-20 h-full w-full max-w-[1440px] mx-auto px-5 sm:px-10 flex flex-col items-center justify-center pb-[clamp(7rem,19svh,13rem)] pt-[clamp(4rem,9svh,5.75rem)]">
          {/* Primary 3-Line Statement with Per-Letter Scroll Shine */}
          <h2
            id="philosophy-heading"
            aria-label="We build practical technology and AI solutions for complex problems— and keep exploring what comes next."
            className="text-center max-w-[min(94vw,1080px)]"
          >
            {parsed.map((line) => (
              <span
                key={line.id}
                className={
                  line.isAccentSerif
                    ? 'block font-serif italic font-normal text-[clamp(1.65rem,min(4.05vw,6.8svh),3.65rem)] leading-[1.18] tracking-[-0.01em] mt-[0.06em] md:whitespace-nowrap'
                    : 'block font-sans font-light text-[clamp(1.55rem,min(3.85vw,6.4svh),3.45rem)] leading-[1.18] tracking-[-0.025em] md:whitespace-nowrap'
                }
              >
                {line.words.map((word) => (
                  <span key={`${line.id}-w-${word.wordIndex}`}>
                    <span className="inline-block whitespace-nowrap">
                      {word.chars.map((token) => (
                        <span
                          key={token.globalIndex}
                          ref={(node) => {
                            charRefs.current[token.globalIndex] = node;
                          }}
                          data-accent={token.isAccent ? '1' : '0'}
                          style={{
                            opacity: prefersReducedMotion ? 1 : 0.2,
                            color: token.isAccent ? '#E2DCFF' : '#FFFFFF',
                          }}
                          className="inline-block transition-none will-change-[opacity,color]"
                        >
                          {token.char}
                        </span>
                      ))}
                    </span>
                    {word.trailingSpaceIndex !== null && (
                      <span
                        ref={(node) => {
                          charRefs.current[word.trailingSpaceIndex!] = node;
                        }}
                        data-accent={line.isAccentSerif ? '1' : '0'}
                      >
                        {' '}
                      </span>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </h2>
        </div>

        {/* Atmospheric Rim Bloom Behind Lunar Horizon Dome */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: prefersReducedMotion ? 0.9 : rimGlowOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36svh] z-10"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(ellipse 46% 52% at 50% 100%, rgba(139, 92, 246, 0.34) 0%, rgba(165, 180, 252, 0.16) 46%, transparent 78%)',
            }}
          />
        </motion.div>

        {/* Bottom Photorealistic Cratered Lunar Horizon Dome */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center overflow-hidden"
        >
          <div className="relative w-[142%] sm:w-[116%] lg:w-[102%] max-w-[1920px] aspect-[1272/575] shrink-0 vsd-lunar-dome-mask">
            <Image
              src="/assets/aistudio/image_7b735b0d.png"
              alt=""
              fill
              sizes="(max-width: 640px) 145vw, (max-width: 1024px) 118vw, 102vw"
              referrerPolicy="no-referrer"
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
