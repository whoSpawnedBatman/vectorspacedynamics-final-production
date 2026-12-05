'use client';

import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, X } from 'lucide-react';
import s from './SelectedWork.module.css';

import { selectedProjects, type SelectedProject } from '@/lib/selected-projects';
import Image from 'next/image';
import BrandLockup from './BrandLockup';
const contact = 'mailto:hello@vectorspacedynamics.com';
const planetaryBackground = '/assets/planetary-horizon.webp';
// Keep placeholder assets out of the production module graph.
const CollaboratorPlaceholders = process.env.NODE_ENV === 'development'
  ? (require('./CollaboratorPlaceholders') as typeof import('./CollaboratorPlaceholders')).default
  : null;

export default function SelectedWork() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<SelectedProject>(selectedProjects[0]);
  return <section id="work" className={s.section} aria-labelledby="work-title">
    <div className="landing-container">
      <header className={s.intro}>
        <div><p className={s.kicker}>Concept projects</p><h2 id="work-title" className="landing-heading">Selected<br/>Work.</h2></div>
        <p>Three illustrative concepts, shown here until our client case studies are ready.</p>
      </header>
      <div className={s.cards}>
        {selectedProjects.map((project, index) => (
          <article key={project.id}>
            <div className={s.cover}>
              <Image src={project.image} alt={project.alt} fill
                sizes={index === 0 ? '(max-width: 1240px) 100vw, 1176px' : '(max-width: 672px) 100vw, (max-width: 1240px) 50vw, 576px'} />
            </div>
            <div className={s.caption}>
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
      <section className={s.brands} aria-labelledby="collaborators-title">
        <header className={s.brandsIntro}>
          <p className={s.label}>Our collaborations</p>
          <h2 id="collaborators-title" className="landing-heading">Better things are built together.</h2>
          <p className={s.brandsDescription}>Working alongside ambitious businesses and creative minds.</p>
        </header>
        {CollaboratorPlaceholders && <CollaboratorPlaceholders />}
      </section>
    </div>
    <div className={s.contact}>
      <div className={s.planet} aria-hidden="true">
        <Image src={planetaryBackground} alt="" fill unoptimized />
      </div>
      <h2 className="landing-heading">Let’s build<br/>what’s next.</h2><p>Have an idea, a problem or a project in mind? Let’s talk.</p><a href={contact}>Start a Conversation <ArrowRight size={15}/></a>
    </div>
    <footer className={`landing-container ${s.footer}`}><div><BrandLockup /><nav aria-label="Footer"><a href="#work">Work</a><a href="#bento-demo">Capabilities</a><a href="#philosophy">Research</a></nav><a href={contact} aria-label="Email Vector Space Dynamics"><Mail size={22}/></a></div><small>© 2026 Vector Space Dynamics. All rights reserved.</small></footer>
    <dialog className={s.dialog} ref={dialog} aria-labelledby="concept-title"><button onClick={()=>dialog.current?.close()} aria-label="Close concept"><X/></button><p className={s.label}>Concept / {selected.category}</p><h3 id="concept-title">{selected.title}</h3><p>{selected.summary}</p><a href={contact}>Discuss this project ↗</a></dialog>
  </section>;
}
