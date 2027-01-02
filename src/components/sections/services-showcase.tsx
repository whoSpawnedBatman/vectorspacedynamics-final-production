'use client';

/* eslint-disable @next/next/no-img-element */
import { type ComponentType, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { photographs, type PhotoAsset, type PhotoKey } from '../../content/media';
import { ButtonLink } from '../ui/ui';
import './services-showcase.css';

gsap.registerPlugin(ScrollTrigger);

export type ServiceVisual =
  | {
      type: 'image';
      imageKey?: PhotoKey;
      src?: string;
      alt?: string;
      srcSet?: string;
      mobileSrcSet?: string;
      sizes?: string;
      width?: number;
      height?: number;
      objectPosition?: string;
    }
  | {
      type: 'video';
      src: string;
      poster?: string;
      alt?: string;
    }
  | {
      type: 'component';
      component: ComponentType;
    };

export type ServiceScene = {
  id: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  visual: ServiceVisual;
};

const SUBTITLES: Record<string, string> = {
  'custom-software': 'Internal operations',
  'custom-software-development': 'Internal operations',
  'ai-and-automation': 'Workflow intelligence',
  'ai-automation': 'Workflow intelligence',
  'saas-products': 'Product engineering',
  'saas-development': 'Product engineering',
  'erp-and-crm': 'Connected systems',
  'erp-crm': 'Connected systems',
  'websites-and-digital-platforms': 'Digital platforms',
  'web-development': 'Digital platforms',
};

function CardMedia({ visual, priority = false }: { visual: ServiceVisual; priority?: boolean }) {
  if (visual.type === 'component') {
    const CustomVisual = visual.component;
    return <CustomVisual />;
  }

  if (visual.type === 'video') {
    return (
      <video
        src={visual.src}
        poster={visual.poster}
        aria-label={visual.alt || ''}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        className="services-stack-img"
      />
    );
  }

  const asset: PhotoAsset | undefined = visual.imageKey ? photographs[visual.imageKey] : undefined;
  const src = visual.src ?? asset?.src ?? '';
  const alt = visual.alt ?? asset?.alt ?? '';
  const srcSet = visual.srcSet ?? asset?.srcSet;
  const mobileSrcSet = visual.mobileSrcSet ?? asset?.mobileSrcSet;
  const sizes = visual.sizes ?? asset?.sizes;
  const objectPosition = visual.objectPosition ?? asset?.objectPosition;

  const imgProps = {
    src,
    alt,
    className: 'services-stack-img',
    style: objectPosition ? { objectPosition } : undefined,
    loading: priority ? ('eager' as const) : ('lazy' as const),
    decoding: priority ? ('sync' as const) : ('async' as const),
  };

  if (srcSet) {
    return (
      <picture>
        {mobileSrcSet && (
          <source media="(max-width: 767px)" srcSet={mobileSrcSet} sizes="100vw" type="image/webp" />
        )}
        <source srcSet={srcSet} sizes={sizes} type="image/webp" />
        <img {...imgProps} />
      </picture>
    );
  }

  return <img {...imgProps} />;
}

const RING_RADIUS = 8.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ServicesShowcase({ scenes }: { scenes: ServiceScene[] }) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mobileWrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState<'pending' | 'pinned' | 'mobile' | 'static'>('pending');

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 900px)');

    const sync = () => {
      if (mqReduce.matches) setMode('static');
      else if (mqMobile.matches) setMode('mobile');
      else setMode('pinned');
    };
    sync();

    mqReduce.addEventListener('change', sync);
    mqMobile.addEventListener('change', sync);
    return () => {
      mqReduce.removeEventListener('change', sync);
      mqMobile.removeEventListener('change', sync);
    };
  }, []);

  // Mobile natural-scroll choreography: progress ring, active card tracking, and lightweight GPU reveals
  useEffect(() => {
    if (mode !== 'mobile' || scenes.length < 2) return;
    const wrap = mobileWrapRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-mobile-card]');
      const ring = wrap.querySelector<SVGCircleElement>('[data-mobile-ring-fill]');

      if (ring) {
        gsap.set(ring, {
          strokeDasharray: RING_CIRCUMFERENCE,
          strokeDashoffset: RING_CIRCUMFERENCE,
        });
        gsap.to(ring, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 65%',
            end: 'bottom 80%',
            scrub: 0.35,
          },
        });
      }

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0.25, y: 28, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          },
        );

        const img = card.querySelector<HTMLElement>('.services-stack-img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.07 },
            {
              scale: 1.0,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              },
            },
          );
        }

        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, wrap);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [mode, scenes.length]);

  useEffect(() => {
    if (mode !== 'pinned' || scenes.length < 2) return;
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
      const titles = gsap.utils.toArray<HTMLElement>('[data-stage-title]');
      const subtitles = gsap.utils.toArray<HTMLElement>('[data-stage-subtitle]');
      const descs = gsap.utils.toArray<HTMLElement>('[data-stage-desc]');
      const ring = stage.querySelector<SVGCircleElement>('[data-ring-fill]');

      if (cards.length !== scenes.length) return;

      // Exact initial resting state: scene 0 visible, 1..n tucked below their tight masks
      cards.forEach((card, i) => {
        gsap.set(card, { flexGrow: i === 0 ? 1 : 0 });
      });
      titles.forEach((el, i) => gsap.set(el, { yPercent: i === 0 ? 0 : 108 }));
      subtitles.forEach((el, i) => gsap.set(el, { yPercent: i === 0 ? 0 : 108 }));
      descs.forEach((el, i) => gsap.set(el, { yPercent: i === 0 ? 0 : 108 }));

      if (ring) {
        gsap.set(ring, {
          strokeDasharray: RING_CIRCUMFERENCE,
          strokeDashoffset: RING_CIRCUMFERENCE,
        });
      }

      const steps = scenes.length - 1;
      const hold = 0.65;
      const transitionDur = 0.85;
      const totalUnits = hold + steps * (transitionDur + hold);

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${Math.round(steps * window.innerHeight * 1.15)}`,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: (self) => {
            triggerRef.current = self;
            const currentTime = self.progress * totalUnits;
            const idx = Math.round((currentTime - hold * 0.5) / (transitionDur + hold));
            const next = Math.max(0, Math.min(steps, idx));
            setActiveIndex((prev) => (prev === next ? prev : next));
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;
      if (ring) {
        tl.to(
          ring,
          {
            strokeDashoffset: 0,
            duration: totalUnits,
            ease: 'none',
          },
          0,
        );
      }

      for (let i = 0; i < steps; i++) {
        const at = hold + i * (transitionDur + hold);

        tl.to(cards[i], { flexGrow: 0, duration: transitionDur }, at)
          .to(cards[i + 1], { flexGrow: 1, duration: transitionDur }, at)
          .to(titles[i], { yPercent: -108, duration: transitionDur * 0.65, ease: 'power2.in' }, at)
          .to(titles[i + 1], { yPercent: 0, duration: transitionDur * 0.65, ease: 'power2.out' }, at + transitionDur * 0.3)
          .to(subtitles[i], { yPercent: -108, duration: transitionDur * 0.65, ease: 'power2.in' }, at)
          .to(subtitles[i + 1], { yPercent: 0, duration: transitionDur * 0.65, ease: 'power2.out' }, at + transitionDur * 0.3)
          .to(descs[i], { yPercent: -108, duration: transitionDur * 0.65, ease: 'power2.in' }, at)
          .to(descs[i + 1], { yPercent: 0, duration: transitionDur * 0.65, ease: 'power2.out' }, at + transitionDur * 0.3);
      }
    }, stage);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      triggerRef.current = null;
      ctx.revert();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
  }, [mode, scenes.length]);

  const jumpToScene = (index: number) => {
    const st = triggerRef.current;
    if (!st || scenes.length < 2) return;
    const progress = index / (scenes.length - 1);
    const targetY = st.start + (st.end - st.start) * progress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  if (!scenes.length) return null;

  if (mode === 'mobile' || mode !== 'pinned' || scenes.length < 2) {
    const isAnimatedMobile = mode === 'mobile';
    return (
      <section className="section scheme-dark services-stage-section" aria-label="Services">
        <div ref={mobileWrapRef} className={`services-mobile-wrap${isAnimatedMobile ? ' is-animated' : ''}`}>
          {isAnimatedMobile && (
            <div className="services-mobile-header">
              <span className="services-left-label">What we do</span>
              <div className="services-mobile-progress">
                <span className="services-mobile-count" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
                </span>
                <svg className="services-ring" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="services-ring-track" cx="12" cy="12" r={RING_RADIUS} />
                  <circle className="services-ring-fill" data-mobile-ring-fill="" cx="12" cy="12" r={RING_RADIUS} />
                </svg>
              </div>
            </div>
          )}
          <div className="services-mobile-list">
            {scenes.map((scene, index) => (
              <article
                key={scene.id}
                className="services-mobile-card"
                data-mobile-card=""
                data-active={isAnimatedMobile && index === activeIndex}
                onTouchStart={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <div className="services-mobile-media">
                  <CardMedia visual={scene.visual} priority={index === 0} />
                </div>
                <div className="services-mobile-body">
                  <span className="services-mobile-subtitle">
                    {SUBTITLES[scene.id] ?? 'Core capability'}
                  </span>
                  <h3>{scene.title}</h3>
                  <p>{scene.description}</p>
                  <ButtonLink href={scene.cta.href} variant="primary">
                    {scene.cta.label}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const activeScene = scenes[activeIndex] ?? scenes[0];

  return (
    <section className="section scheme-dark services-stage-section" aria-label="Services">
      <div ref={stageRef} className="services-split-stage">
        <div className="services-left-panel">
          <div className="services-left-top">
            <span className="services-left-label">What we do</span>
            <svg className="services-ring" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="services-ring-track" cx="12" cy="12" r={RING_RADIUS} />
              <circle className="services-ring-fill" data-ring-fill="" cx="12" cy="12" r={RING_RADIUS} />
            </svg>
          </div>

          <div className="services-left-center">
            <div className="services-slot-stack">
              {scenes.map((scene, index) => (
                <div key={scene.id} className="services-mask" aria-hidden={index !== activeIndex}>
                  <h3 className="services-title-text" data-stage-title="">
                    {scene.title}
                  </h3>
                </div>
              ))}
            </div>

            <div className="services-slot-stack">
              {scenes.map((scene, index) => (
                <div key={scene.id} className="services-mask" aria-hidden={index !== activeIndex}>
                  <span className="services-subtitle-text" data-stage-subtitle="">
                    {SUBTITLES[scene.id] ?? 'Core capability'}
                  </span>
                </div>
              ))}
            </div>

            <div className="services-cta-wrap">
              <ButtonLink href={activeScene.cta.href} variant="primary">
                {activeScene.cta.label}
              </ButtonLink>
            </div>
          </div>

          <div className="services-left-bottom">
            {scenes.map((scene, index) => (
              <div key={scene.id} className="services-mask" aria-hidden={index !== activeIndex}>
                <p className="services-desc-text" data-stage-desc="">
                  {scene.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="services-right-stack">
          {scenes.map((scene, index) => (
            <div
              key={scene.id}
              className="services-stack-card"
              data-stack-card=""
              data-active={index === activeIndex}
              role="button"
              tabIndex={0}
              aria-label={`View ${scene.title}`}
              onClick={() => jumpToScene(index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  jumpToScene(index);
                }
              }}
            >
              <CardMedia visual={scene.visual} priority={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
