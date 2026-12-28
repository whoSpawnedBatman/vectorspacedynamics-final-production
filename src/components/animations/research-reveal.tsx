'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function ResearchReveal({ children }: { children: ReactNode }) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;

    element.dataset.ready = 'true';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) {
      element.dataset.revealed = 'true';
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.revealed = 'true';
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={revealRef} className="research-reveal">{children}</div>;
}
