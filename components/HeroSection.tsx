'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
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
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useGSAP(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const philosophy = document.getElementById('philosophy');
    if (reduceMotion || !section || !scene || !philosophy) return;

    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (min-height: 600px) and (pointer: fine)', () => {
      // The next section reaches the viewport top exactly as the hero pin releases.
      gsap.set(section, { height: '64svh', zIndex: 1, pointerEvents: 'none' });
      gsap.set(philosophy, { '--philosophy-arrival': 0.36 });

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: scene,
          pinSpacing: false,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
        .to('[data-hero-media]', { scale: 1.13, yPercent: 5, duration: 1, ease: 'power2.out' }, 0)
        .to('[data-hero-departure]', {
          y: -52, autoAlpha: 0, duration: 0.42, stagger: 0.04, ease: 'sine.inOut',
        }, 0.03)
        .to('[data-hero-surface]', { autoAlpha: 0, duration: 0.62, ease: 'sine.inOut' }, 0.38);
    }, section);
    return () => media.revert();
  }, { scope: sectionRef, dependencies: [reduceMotion], revertOnUpdate: true });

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
    <section ref={sectionRef} id="top" aria-label="Vector Space Dynamics introduction" className="relative">
      <div ref={sceneRef} className="pointer-events-none">
        <div data-hero-surface className="pointer-events-auto relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center bg-black text-white">
          {!reduceMotion && (
            <>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
                <div data-hero-media className="absolute inset-0">
                  <video
                    ref={videoRef}
                    src="/vsd-indigo-4k.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="size-full object-cover scale-105"
                  />
                </div>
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
              <h1 data-hero-departure className="font-hero font-medium text-[clamp(1.85rem,3vw,2.9rem)] leading-[1.08] tracking-[-0.032em] text-balance mb-3">
                Make ambitious ideas work.
              </h1>

              <p data-hero-departure className="font-hero font-normal text-[0.875rem] sm:text-[0.95rem] leading-[1.45] tracking-[-0.01em] text-white/75 max-w-[600px] text-balance mb-7 lg:mb-9">
                We build AI and software that solve complex problems, simplify operations, and scale with your business.
              </p>

              <a
                data-hero-departure
                href="#philosophy"
                className="inline-flex items-center justify-center h-10 px-6 rounded-full text-[13px] font-normal tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 bg-white hover:bg-neutral-200 text-neutral-950"
              >
                Explore Our Work
              </a>

              {/* Trusted By Top Teams + Original VSD Partner Logos */}
              <div data-hero-departure className="w-full mt-12 sm:mt-14 lg:mt-16 flex flex-col items-center">
                <p className="font-hero text-xs font-medium tracking-[-0.005em] text-white/55 mb-5 sm:mb-6 lg:mb-8">
                  Trusted by top teams
                </p>
                <HeroBrandMarquee />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
