'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OrbitalSunrise } from '../effects/orbital-sunrise';

gsap.registerPlugin(ScrollTrigger);

export function OurVisionSection({ id }: { id: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const earthRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const bodyRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (earthRef.current) {
        gsap.fromTo(
          earthRef.current,
          { y: 36, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      const items = [eyebrowRef.current, titleRef.current, bodyRef.current].filter(Boolean);
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-title`}
      data-motion-section={id}
      className="our-vision"
    >
      <div ref={earthRef} className="our-vision__earth" aria-hidden="true">
        <OrbitalSunrise className="our-vision__canvas" />
      </div>

      <div className="our-vision__content">
        <p ref={eyebrowRef} className="our-vision__eyebrow">
          OUR VISION
        </p>
        <h2 ref={titleRef} id={`${id}-title`} className="our-vision__title">
          Our ambitions
          <br />
          extend beyond Earth.
        </h2>
        <p ref={bodyRef} className="our-vision__body">
          Today, we build software and AI systems for businesses. Our long-term goal is to bring
          that engineering experience to space research.
        </p>
      </div>
    </section>
  );
}
