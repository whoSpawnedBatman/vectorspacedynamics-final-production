'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import PlasmaWave from '@/components/PlasmaWave';
import { useThemeMode } from '@/components/ThemeToggle';

interface StatementLine {
  id: string;
  text: string;
  isAccentSerif?: boolean;
}

const STATEMENT_LINES: StatementLine[] = [
  { id: 'line-1', text: 'We build practical technology and' },
  { id: 'line-2', text: 'AI solutions for complex problems' },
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
  const [waveVisible, setWaveVisible] = useState(false);
  const theme = useThemeMode();
  const isLight = theme === 'light';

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

  const paintCharacters = (progress: number, instantFull: boolean) => {
    const startWindow = 0.03;
    const endWindow = 0.78;
    const span = endWindow - startWindow;
    const revealBand = 0.05;
    const shineSigma = 0.026;

    for (let i = 0; i < totalChars; i++) {
      const el = charRefs.current[i];
      if (!el) continue;

      if (instantFull) {
        el.style.opacity = '1';
        el.style.textShadow = isLight
          ? '0 0 14px rgba(109, 40, 217, 0.14)'
          : '0 0 12px rgba(255, 255, 255, 0.35), 0 0 28px rgba(167, 139, 250, 0.25)';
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

      const opacity = 0.42 + Math.max(lit, shine * 0.8) * 0.58;
      el.style.opacity = opacity.toFixed(3);

      if (shine > 0.02) {
        if (isLight) {
          const indigoAlpha = (shine * 0.35).toFixed(3);
          const purpleAlpha = (shine * 0.28).toFixed(3);
          const blur1 = (8 + shine * 10).toFixed(1);
          const blur2 = (20 + shine * 18).toFixed(1);
          el.style.textShadow = `0 0 ${blur1}px rgba(109, 40, 217, ${indigoAlpha}), 0 0 ${blur2}px rgba(14, 165, 233, ${purpleAlpha})`;
        } else {
          const whiteAlpha = (shine * 0.95).toFixed(3);
          const amberAlpha = (shine * 0.75).toFixed(3);
          const purpleAlpha = (shine * 0.65).toFixed(3);
          const blur1 = (8 + shine * 12).toFixed(1);
          const blur2 = (18 + shine * 22).toFixed(1);
          const blur3 = (32 + shine * 36).toFixed(1);
          el.style.textShadow = `0 0 ${blur1}px rgba(255, 255, 255, ${whiteAlpha}), 0 0 ${blur2}px rgba(245, 194, 138, ${amberAlpha}), 0 0 ${blur3}px rgba(168, 85, 247, ${purpleAlpha})`;
        }
      } else if (lit > 0.1) {
        el.style.textShadow = isLight
          ? 'none'
          : `0 0 10px rgba(255, 255, 255, ${(lit * 0.2).toFixed(3)}), 0 0 22px rgba(168, 85, 247, ${(lit * 0.14).toFixed(3)})`;
      } else {
        el.style.textShadow = 'none';
      }
    }
  };

  useEffect(() => {
    paintCharacters(smoothProgress.get(), Boolean(prefersReducedMotion));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, isLight]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    paintCharacters(latest, Boolean(prefersReducedMotion));
    setWaveVisible(latest >= 0.03);
  });

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative z-[1] w-full h-[195svh] bg-[var(--bg-page)]"
    >
      {/* Sticky full-viewport stage: holds while letters shine, then dissolves cleanly into services */}
      <div className="sticky top-0 h-[100svh] min-h-[600px] w-full overflow-hidden bg-[var(--bg-page)] text-[var(--text-primary)] select-none">
        <div
          aria-hidden="true"
          data-philosophy-wave
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-700 motion-reduce:transform-none! motion-reduce:opacity-100! ${waveVisible ? 'opacity-100' : 'opacity-[var(--philosophy-arrival,0)]'
            }`}
        >
          <PlasmaWave
            colors={['#A855F7', '#06B6D4']}
            speed={1}
            bend1={1}
            bend2={0.5}
            thickness={0.3}
            focalLength={0.75}
            glow={1}
            core={0.6}
            brightness={isLight ? 0.9 : 0.85}
            fade={0.35}
            opacity={isLight ? 0.26 : 0.45}
            lightMode={isLight}
            mouseInteraction={true}
          />
        </div>
        {/* Center Editorial Composition: 3-Line Illuminated Statement */}
        <div className="relative z-20 h-full w-full max-w-[1440px] mx-auto px-5 sm:px-10 flex flex-col items-center justify-center py-16">
          {/* Primary 3-Line Statement with Per-Letter Scroll Shine */}
          <h2
            id="philosophy-heading"
            data-philosophy-statement
            aria-label="We build practical technology and AI solutions for complex problems and keep exploring what comes next."
            className="text-center max-w-[min(94vw,900px)] motion-reduce:transform-none!"
          >
              {parsed.map((line) => (
                <span
                  key={line.id}
                  className={
                    line.isAccentSerif
                      ? 'block font-serif italic font-normal text-[clamp(1.35rem,min(2.8vw,4.5svh),2.45rem)] leading-[1.22] tracking-[-0.01em] mt-[0.06em] md:whitespace-nowrap'
                      : 'block font-sans font-light text-[clamp(1.25rem,min(2.6vw,4.2svh),2.25rem)] leading-[1.22] tracking-[-0.025em] md:whitespace-nowrap'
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
                            style={{
                              opacity: 0.58,
                              color: token.isAccent ? (isLight ? '#6e6e73' : '#a3a3a3') : 'inherit',
                            }}
                            className="inline-block transition-none will-change-opacity motion-reduce:opacity-100!"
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
      </div>
    </section>
  );
}
