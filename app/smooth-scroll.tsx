'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | undefined;

    function syncPreference() {
      lenis?.destroy();
      lenis = preference.matches
        ? undefined
        : new Lenis({ autoRaf: true, anchors: true, syncTouch: false, lerp: 0.18 });
    }

    syncPreference();
    preference.addEventListener('change', syncPreference);

    return () => {
      preference.removeEventListener('change', syncPreference);
      lenis?.destroy();
    };
  }, []);

  return null;
}
