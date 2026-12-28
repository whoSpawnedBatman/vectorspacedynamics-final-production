'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type TransitionDirection = 'dark-to-light' | 'light-to-dark';

export interface GradientWaveTransitionProps {
  /** Transition progress from 0 (transparent source) to 1 (solid target) */
  progress: number;
  /** Sweep direction across the viewport */
  direction?: TransitionDirection;
  /** Base peak amplitude of the double-lobe wave (fraction of viewport height) */
  waveAmplitude?: number;
  /** Wave cycles across the viewport width */
  waveFrequency?: number;
  /** Horizontal phase offset of the first crest */
  wavePhase?: number;
  /** Mid-sweep arch strength so the center-right leads */
  archStrength?: number;
  /** Downward drag multiplier on the right edge */
  rightEdgeDrop?: number;
  /** Softness multiplier for the gradient band width */
  bandSpread?: number;
  /** Glow saturation (0 = monochrome wipe, 1 = full electric violet) */
  glowIntensity?: number;
  /** Dark surface hex */
  darkColor?: string;
  /** Light surface hex */
  lightColor?: string;
  /** Core glow accent hex (default uses the exact reference RGB curve) */
  accentColor?: string;
  /** Deep shadow shoulder hex (used for custom accent colors) */
  accentDeepColor?: string;
  /** Soft highlight shoulder hex (used for custom accent colors) */
  accentSoftColor?: string;
  /** Optional className for sizing/layering */
  className?: string;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

const BUFFER_W = 320;
const BUFFER_H = 200;

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function mixRgb(a: RGB, b: RGB, t: number): RGB {
  const k = clamp01(t);
  return {
    r: a.r + (b.r - a.r) * k,
    g: a.g + (b.g - a.g) * k,
    b: a.b + (b.b - a.b) * k,
  };
}

export function GradientWaveTransition({
  progress,
  direction = 'dark-to-light',
  waveAmplitude = 0.114,
  waveFrequency = 1.47,
  wavePhase = 0.07,
  archStrength = 0.255,
  rightEdgeDrop = 2.0,
  bandSpread = 1.0,
  glowIntensity = 1.0,
  darkColor = '#0b0907',
  lightColor = '#ffffff',
  accentColor = '#704de7',
  accentDeepColor = '#271353',
  accentSoftColor = '#c3adff',
  className = 'pointer-events-none fixed inset-0 h-full w-full',
}: GradientWaveTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgDataRef = useRef<ImageData | null>(null);
  const crestsRef = useRef<Float32Array>(new Float32Array(BUFFER_W));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const p = clamp01(progress);

    if (p <= 0.0005) {
      ctx.clearRect(0, 0, BUFFER_W, BUFFER_H);
      return;
    }

    if (!imgDataRef.current) {
      imgDataRef.current = ctx.createImageData(BUFFER_W, BUFFER_H);
    }

    const img = imgDataRef.current;
    const data = img.data;

    const dark = hexToRgb(darkColor);
    const light = hexToRgb(lightColor);
    const accentDeep = hexToRgb(accentDeepColor);
    const accent = hexToRgb(accentColor);
    const accentSoft = hexToRgb(accentSoftColor);

    const source = direction === 'dark-to-light' ? dark : light;
    const target = direction === 'dark-to-light' ? light : dark;

    if (p >= 0.9995) {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = target.r;
        data[i + 1] = target.g;
        data[i + 2] = target.b;
        data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      return;
    }

    // Band half-width: sharp at entry (~10.8%), blooming wider at crest (~24.5%)
    const halfBand = lerp(0.108, 0.245, smoothstep(0.08, 0.72, p)) * bandSpread;
    const invHalfBand = 1 / halfBand;

    // Wave base sweep with enough margin so p=0 is pure source and p=1 is pure target
    const margin = 0.28 * bandSpread + 0.14;
    const baseY = lerp(1 + margin, -margin - 0.08, p);
    const waveEnv = Math.pow(1 - p, 0.85) * 0.92 + 0.08;
    const archEnv = smoothstep(0.06, 0.42, p) * lerp(1.0, 0.72, smoothstep(0.55, 1.0, p));

    // Precompute vertical crest position per column
    const crests = crestsRef.current;
    for (let x = 0; x < BUFFER_W; x++) {
      const u = x / (BUFFER_W - 1);
      const wave = -Math.cos(2 * Math.PI * waveFrequency * (u - wavePhase)) * waveAmplitude * waveEnv;
      const d = u - 0.58;
      const sideScale = d > 0 ? 1.8 * rightEdgeDrop : 1.8;
      const arch = d * d * sideScale * archStrength * archEnv;
      crests[x] = baseY + wave + arch;
    }

    const isReferenceViolet =
      Math.abs(accent.r - 112) <= 2 &&
      Math.abs(accent.g - 77) <= 2 &&
      Math.abs(accent.b - 231) <= 2;

    const k = clamp01(glowIntensity);

    for (let y = 0; y < BUFFER_H; y++) {
      const v = y / (BUFFER_H - 1);
      const rowOffset = y * BUFFER_W * 4;

      for (let x = 0; x < BUFFER_W; x++) {
        const signedDist = (v - crests[x]) * invHalfBand;
        const idx = rowOffset + x * 4;

        if (signedDist <= -1.08) {
          data[idx] = 0;
          data[idx + 1] = 0;
          data[idx + 2] = 0;
          data[idx + 3] = 0;
          continue;
        }

        if (signedDist >= 1.08) {
          const topFeather = smoothstep(0.0, 0.10, v);
          data[idx] = target.r;
          data[idx + 1] = target.g;
          data[idx + 2] = target.b;
          data[idx + 3] = Math.round(topFeather * 255);
          continue;
        }

        const t = clamp01((signedDist + 1.08) / 2.16);
        const topFeather = smoothstep(0.0, 0.10, v);
        const alpha = smoothstep(0.0, 0.34, t) * topFeather;
        const plain = mixRgb(source, target, smoothstep(0.0, 1.0, t));
        const u = direction === 'dark-to-light' ? t : 1 - t;

        let rgb: RGB;
        if (isReferenceViolet) {
          // Exact chromatic-dispersion S-curves matching the reference video
          rgb = {
            r: lerp(dark.r, light.r, Math.pow(smoothstep(0.0, 0.94, u), 1.32)),
            g: lerp(dark.g, light.g, Math.pow(smoothstep(0.08, 0.94, u), 1.56)),
            b: lerp(dark.b, light.b, Math.pow(smoothstep(0.0, 0.62, u), 1.15)),
          };
        } else {
          // Seamless C2 curve for custom accent palettes
          const auraPeak = Math.pow(Math.sin(Math.PI * t), 1.15);
          const deepToCore = mixRgb(accentDeep, accent, smoothstep(0.05, 0.62, u));
          const coreToSoft = mixRgb(accent, accentSoft, smoothstep(0.38, 0.95, u));
          const chroma = mixRgb(deepToCore, coreToSoft, smoothstep(0.0, 1.0, u));
          rgb = mixRgb(plain, chroma, clamp01(auraPeak * 0.98));
        }

        if (k < 0.999) {
          rgb = mixRgb(plain, rgb, k);
        }

        // Subtle deterministic dither to prevent 8-bit gradient banding
        const dither = ((((x * 1973 + y * 9277 + 12569) * 26699) >>> 24) / 255 - 0.5) * 1.1;

        data[idx] = Math.max(0, Math.min(255, Math.round(rgb.r + dither)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(rgb.g + dither)));
        data[idx + 2] = Math.max(0, Math.min(255, Math.round(rgb.b + dither)));
        data[idx + 3] = Math.max(0, Math.min(255, Math.round(alpha * 255)));
      }
    }

    ctx.putImageData(img, 0, 0);
  }, [
    progress,
    direction,
    waveAmplitude,
    waveFrequency,
    wavePhase,
    archStrength,
    rightEdgeDrop,
    bandSpread,
    glowIntensity,
    darkColor,
    lightColor,
    accentColor,
    accentDeepColor,
    accentSoftColor,
  ]);

  return (
    <canvas
      ref={canvasRef}
      width={BUFFER_W}
      height={BUFFER_H}
      aria-hidden="true"
      className={className}
      style={{ imageRendering: 'auto' }}
    />
  );
}

export function ScrollGradientWaveTransition({
  direction = 'dark-to-light',
  darkColor = '#000000',
  lightColor = '#f5f5f6',
}: {
  direction?: TransitionDirection;
  darkColor?: string;
  lightColor?: string;
}) {
  const regionRef = useRef<HTMLDivElement | null>(null);
  const dirRef = useRef(direction);
  dirRef.current = direction;
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = regionRef.current;
    if (!el || reducedMotion) return;

    const sync = () => {
      const vh = Math.max(1, window.innerHeight);
      const rect = el.getBoundingClientRect();
      const raw = clamp01((0.92 * vh - rect.top) / (0.85 * vh));
      // dark-to-light settles at 0.64; light-to-dark sweeps to 0.82 so violet clears
      // completely out of the bottom into solid #000000 before Research enters
      setProgress(raw * (dirRef.current === 'dark-to-light' ? 0.64 : 0.82));
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: sync,
      onRefresh: sync,
    });

    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      sync();
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      st.kill();
    };
  }, [reducedMotion]);

  const isDarkToLight = direction === 'dark-to-light';

  return (
    <div
      ref={regionRef}
      className={`gradient-wave-region gradient-wave-region--${direction}`}
      data-direction={direction}
      aria-hidden="true"
    >
      {reducedMotion ? (
        <div className={`gradient-wave-fallback gradient-wave-fallback--${direction}`} />
      ) : (
        <GradientWaveTransition
          progress={progress}
          direction={direction}
          darkColor={darkColor}
          lightColor={lightColor}
          waveAmplitude={isDarkToLight ? 0.16 : 0.15}
          waveFrequency={isDarkToLight ? 1.52 : 1.47}
          wavePhase={0.07 + progress * 0.16}
          archStrength={isDarkToLight ? 0.30 : 0.28}
          bandSpread={isDarkToLight ? 1.15 : 1.1}
          glowIntensity={1.0}
          className="gradient-wave-canvas"
        />
      )}
    </div>
  );
}
