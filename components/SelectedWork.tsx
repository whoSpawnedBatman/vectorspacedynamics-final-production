'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Mail, X } from 'lucide-react';
import s from './SelectedWork.module.css';

import { selectedProjects, type SelectedProject } from '@/lib/selected-projects';
import Image from 'next/image';
import BrandLockup from './BrandLockup';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}
const contact = 'mailto:hello@vectorspacedynamics.com';
const planetaryBackground = '/assets/planetary-horizon.webp';
// Keep placeholder assets out of the production module graph.
const CollaboratorPlaceholders = process.env.NODE_ENV === 'development'
  ? (require('./CollaboratorPlaceholders') as typeof import('./CollaboratorPlaceholders')).default
  : null;

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<SelectedProject>(selectedProjects[0]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        // 3. Capabilities -> Selected Work: Subtle heading lift
        gsap.fromTo(
          '[data-work-intro]',
          { y: 18, autoAlpha: 0.35 },
          {
            y: 0,
            autoAlpha: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '[data-work-intro]',
              start: 'top 90%',
              end: 'top 58%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );

        // 3. Project cards: Restrained aperture reveal + subtle parallax
        gsap.utils.toArray<HTMLElement>('[data-work-card]').forEach((card) => {
          const cover = card.querySelector('[data-work-cover]');
          const parallax = card.querySelector('[data-work-parallax]');

          if (cover) {
            gsap.fromTo(
              cover,
              { clipPath: 'inset(6% 3% 6% 3% round 8px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 0px)',
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 90%',
                  end: 'top 50%',
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          if (parallax) {
            gsap.fromTo(
              parallax,
              { scale: 1.06, yPercent: -3 },
              {
                scale: 1,
                yPercent: 3,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });

        // 4. Selected Work -> Collaborators: Calm settle without hiding logos
        gsap.fromTo(
          '[data-brands-intro]',
          { y: 16, autoAlpha: 0.4 },
          {
            y: 0,
            autoAlpha: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '[data-brands-section]',
              start: 'top 88%',
              end: 'top 58%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );

        // 5. Collaborators -> Planetary CTA: Planetary emergence + coordinated reveal
        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-cta-section]',
            start: 'top 90%',
            end: 'top 32%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        ctaTl
          .fromTo(
            '[data-planet-bg]',
            { yPercent: 8, scale: 1.1, autoAlpha: 0.35 },
            { yPercent: 0, scale: 1, autoAlpha: 1, duration: 0.85, ease: 'power2.out' },
            0
          )
          .fromTo(
            ['[data-cta-heading]', '[data-cta-copy]', '[data-cta-button]'],
            { y: 22, autoAlpha: 0.15 },
            { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.65, ease: 'power2.out' },
            0.12
          );

        // 6. CTA -> Footer: Compact curtain reveal
        gsap.fromTo(
          '[data-footer]',
          { yPercent: -24, autoAlpha: 0.35 },
          {
            yPercent: 0,
            autoAlpha: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '[data-footer]',
              start: 'top 98%',
              end: 'bottom bottom',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }, section);

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  return <section ref={sectionRef} id="work" className={s.section} aria-labelledby="work-title">
    <div className="landing-container">
      <header data-work-intro className={s.intro}>
        <div><p className={s.kicker}>Concept projects</p><h2 id="work-title" className="landing-heading">Selected<br/>Work.</h2></div>
        <p>Three illustrative concepts, shown here until our client case studies are ready.</p>
      </header>
      <div className={s.cards}>
        {selectedProjects.map((project, index) => (
          <article key={project.id} data-work-card>
            <div data-work-cover className={s.cover}>
              <div data-work-parallax className="relative size-full">
                <Image src={project.image} alt={project.alt} fill
                  sizes={index === 0 ? '(max-width: 1240px) 100vw, 1176px' : '(max-width: 672px) 100vw, (max-width: 1240px) 50vw, 576px'} />
              </div>
            </div>
            <div data-work-caption className={s.caption}>
              <p className={s.label}>Concept · {project.category}</p>
              <h3><button aria-label={'View concept: ' + project.title} onClick={() => {
                setSelected(project);
                dialog.current?.showModal();
              }}>
                {project.title}<ArrowUpRight size={18} aria-hidden="true" />
              </button></h3>
            </div>
          </article>
        ))}
      </div>
      <section data-brands-section className={s.brands} aria-labelledby="collaborators-title">
        <header data-brands-intro className={s.brandsIntro}>
          <p className={s.label}>Our collaborations</p>
          <h2 id="collaborators-title" className="landing-heading">Better things are built together.</h2>
          <p className={s.brandsDescription}>Working alongside ambitious businesses and creative minds.</p>
        </header>
        {CollaboratorPlaceholders && <CollaboratorPlaceholders />}
      </section>
    </div>
    <div data-cta-section className={`${s.contact} relative z-[2] bg-black`}>
      <div data-planet-bg className={s.planet} aria-hidden="true">
        <Image src={planetaryBackground} alt="" fill unoptimized />
      </div>
      <h2 data-cta-heading className="landing-heading">Let’s build<br/>what’s next.</h2><p data-cta-copy>Have an idea, a problem or a project in mind? Let’s talk.</p><a data-cta-button href={contact}>Start a Conversation <ArrowRight size={15}/></a>
    </div>
    <footer data-footer className={`landing-container relative z-[1] ${s.footer}`}><div><BrandLockup /><nav aria-label="Footer"><a href="#work">Work</a><a href="#bento-demo">Capabilities</a><a href="#philosophy">Research</a></nav><a href={contact} aria-label="Email Vector Space Dynamics"><Mail size={22}/></a></div><small>© 2026 Vector Space Dynamics. All rights reserved.</small></footer>
    <dialog className={s.dialog} ref={dialog} aria-labelledby="concept-title"><button onClick={()=>dialog.current?.close()} aria-label="Close concept"><X/></button><p className={s.label}>Concept / {selected.category}</p><h3 id="concept-title">{selected.title}</h3><p>{selected.summary}</p><a href={contact}>Discuss this project ↗</a></dialog>
  </section>;
}
