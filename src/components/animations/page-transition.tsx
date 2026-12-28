'use client';

import {
  createContext,
  type AnchorHTMLAttributes,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import './page-transition.css';

type Phase = 'idle' | 'leaving' | 'covered' | 'entering' | 'expanding';

const TransitionContext = createContext<{
  navigate: (href: string) => void;
  prefetch: (href: string) => void;
} | null>(null);

const COVER_DURATION_MS = 620;
const MIN_HOLD_MS = 180;
const FALLBACK_ENTER_MS = 900;
const ENTER_DURATION_MS = 560;
const EXPAND_DURATION_MS = 420;

export function usePageTransition() {
  return useContext(TransitionContext);
}

export function PageTransitionProvider({
  children,
  mark = <span>V</span>,
}: {
  children: ReactNode;
  mark?: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const targetPathRef = useRef<string | null>(null);
  const coveredAtRef = useRef<number>(0);
  const leavingOriginRef = useRef<string | undefined>(undefined);
  const timersRef = useRef<number[]>([]);
  const rafsRef = useRef<number[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (phase === 'idle') {
      root.classList.remove('vsd-transition-active');
    } else {
      root.classList.add('vsd-transition-active');
    }
    return () => {
      root.classList.remove('vsd-transition-active');
    };
  }, [phase]);

  const clearScheduled = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    for (const id of rafsRef.current) window.cancelAnimationFrame(id);
    rafsRef.current = [];
  }, []);

  const prefetch = useCallback(
    (href: string) => {
      if (!href.startsWith('/') || href.startsWith('//')) return;
      router.prefetch(href);
    },
    [router],
  );

  const startEnter = useCallback(() => {
    clearScheduled();
    targetPathRef.current = null;

    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        setPhase('entering');
        const expandTimer = window.setTimeout(() => {
          setPhase('expanding');
          const doneTimer = window.setTimeout(() => {
            leavingOriginRef.current = undefined;
            setPhase('idle');
          }, EXPAND_DURATION_MS);
          timersRef.current.push(doneTimer);
        }, ENTER_DURATION_MS);
        timersRef.current.push(expandTimer);
      });
      rafsRef.current.push(raf2);
    });
    rafsRef.current.push(raf1);
  }, [clearScheduled]);

  useEffect(() => {
    if (phase === 'covered' && targetPathRef.current && pathname === targetPathRef.current) {
      const elapsed = performance.now() - coveredAtRef.current;
      const wait = Math.max(0, MIN_HOLD_MS - elapsed);

      if (wait === 0) {
        startEnter();
      } else {
        const holdTimer = window.setTimeout(() => {
          startEnter();
        }, wait);
        timersRef.current.push(holdTimer);
      }
    }
  }, [pathname, phase, startEnter]);

  useEffect(() => {
    return () => clearScheduled();
  }, [clearScheduled]);

  const navigate = useCallback(
    (href: string) => {
      if (phase !== 'idle') return;

      const currentUrl = window.location.pathname + window.location.search;
      if (href === window.location.pathname || href === currentUrl) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        router.push(href);
        return;
      }

      const targetPath = href.split(/[?#]/)[0] || '/';
      targetPathRef.current = targetPath;
      leavingOriginRef.current = `50% ${window.scrollY + window.innerHeight / 2}px`;
      router.prefetch(href);
      clearScheduled();
      setPhase('leaving');

      const pushTimer = window.setTimeout(() => {
        leavingOriginRef.current = undefined;
        coveredAtRef.current = performance.now();
        setPhase('covered');
        router.push(href);

        const fallbackTimer = window.setTimeout(() => {
          startEnter();
        }, FALLBACK_ENTER_MS);
        timersRef.current.push(fallbackTimer);
      }, COVER_DURATION_MS);

      timersRef.current.push(pushTimer);
    },
    [clearScheduled, phase, router, startEnter],
  );

  const pageClass = phase === 'idle' ? 'vsd-page' : `vsd-page is-${phase}`;
  const overlayClass = phase === 'idle' ? 'vsd-transition' : `vsd-transition is-${phase}`;
  const pageStyle =
    phase === 'leaving' && leavingOriginRef.current
      ? { transformOrigin: leavingOriginRef.current }
      : undefined;

  return (
    <TransitionContext.Provider value={{ navigate, prefetch }}>
      <div className={pageClass} style={pageStyle}>
        {children}
      </div>

      <div className={overlayClass} aria-hidden="true">
        <div className="vsd-loader">{mark}</div>
      </div>
    </TransitionContext.Provider>
  );
}

export function TransitionLink({
  href,
  children,
  onClick,
  onMouseEnter,
  onFocus,
  target,
  download,
  ...props
}: {
  href: string;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const context = useContext(TransitionContext);

  if (!context) {
    throw new Error('TransitionLink must be inside PageTransitionProvider');
  }

  const { navigate, prefetch } = context;

  function handleMouseEnter(event: MouseEvent<HTMLAnchorElement>) {
    onMouseEnter?.(event);
    if (!target || target === '_self') prefetch(href);
  }

  function handleFocus(event: FocusEvent<HTMLAnchorElement>) {
    onFocus?.(event);
    if (!target || target === '_self') prefetch(href);
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== '_self') ||
      download !== undefined ||
      !href.startsWith('/') ||
      href.startsWith('//')
    ) {
      return;
    }

    event.preventDefault();
    navigate(href);
  }

  return (
    <a
      href={href}
      target={target}
      download={download}
      onMouseEnter={handleMouseEnter}
      onFocus={handleFocus}
      onClick={handleClick}
      {...props}
    >
      {children}
    </a>
  );
}
