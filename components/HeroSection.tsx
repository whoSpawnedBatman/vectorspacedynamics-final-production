'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play } from 'lucide-react';
import HeroBrandMarquee from '@/components/HeroBrandMarquee';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(callback: () => void) {
  const preference = window.matchMedia(REDUCED_MOTION_QUERY);
  preference.addEventListener('change', callback);
  return () => preference.removeEventListener('change', callback);
}

function getMotionPreference() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export default function HeroSection() {
  const reduceMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    () => true
  );
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncPlayback = () => setPlaying(!video.paused);
    syncPlayback();
    video.addEventListener('play', syncPlayback);
    video.addEventListener('pause', syncPlayback);
    return () => {
      video.removeEventListener('play', syncPlayback);
      video.removeEventListener('pause', syncPlayback);
    };
  }, [reduceMotion]);

  async function toggleVideo() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      await video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }

  return (
    <section
      id="top"
      aria-label="Vector Space Dynamics introduction"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center bg-black text-white"
    >
      {!reduceMotion && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
            <video
              ref={videoRef}
              src="/vsd-indigo-4k.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="size-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.28)_55%,transparent_75%,black_100%)]" />
          </div>
          <button
            type="button"
            aria-label={playing ? 'Pause background video' : 'Play background video'}
            onClick={toggleVideo}
            className="absolute bottom-2 right-3 z-20 inline-flex size-11 cursor-pointer items-center justify-center bg-transparent text-white/75 hover:text-white transition-colors sm:bottom-4 sm:right-8 motion-reduce:hidden"
          >
            {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
          </button>
        </>
      )}

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-16 flex flex-col items-center text-center font-hero">
        <div className="flex flex-col items-center w-full">
          {/* Primary Single-Line Display Headline */}
          <h1 className="font-hero font-medium text-[clamp(2rem,3.3vw,3.375rem)] leading-[1.06] tracking-[-0.032em] text-balance mb-3">
            Make ambitious ideas work.
          </h1>

          <p className="font-hero font-medium text-[0.9375rem] sm:text-base leading-[1.4] tracking-[-0.012em] opacity-90 max-w-[680px] text-balance mb-6 sm:mb-7 lg:mb-10">
            We build AI and software that solve complex problems, simplify operations, and scale with your business.
          </p>

          <a
            href="#philosophy"
            className="inline-flex items-center justify-center h-11 sm:h-[42px] px-6 sm:px-7 rounded-full text-[13.5px] sm:text-[14px] font-normal tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 bg-white hover:bg-neutral-200 text-neutral-950"
          >
            Explore Our Work
          </a>

          {/* Trusted By Top Teams + Original VSD Partner Logos */}
          <div className="w-full mt-10 sm:mt-12 lg:mt-16 flex flex-col items-center">
            <p className="font-hero text-[13px] sm:text-[13.5px] font-medium tracking-[-0.005em] opacity-80 mb-5 sm:mb-6 lg:mb-9">
              Trusted by top teams
            </p>
            <HeroBrandMarquee />
          </div>
        </div>
      </div>
    </section>
  );
}
