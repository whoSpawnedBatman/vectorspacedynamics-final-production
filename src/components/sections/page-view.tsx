import { Fragment } from 'react';
import type { PageContent, PageSection } from '../../types/types';
import { contactPrompt } from '../../content/forms';
import { ScrollGradientWaveTransition } from '../effects/gradient-wave-transition';
import SplashCursor from '../effects/splash-cursor';
import { SiteNav } from '../layout/nav';
import { SiteFooter } from '../layout/footer';
import { logoSource } from '../ui/site-assets';
import {
  Bento, BentoIntro, BentoShowcase, CallToAction, Enquiry, Faq, FeatureList, Hero, MediaFeature,
  PageHeading, Partners, Process, Projects, SplitIntro, Testimonials,
} from './sections';

function getSectionTone(section: PageSection): 'dark' | 'light' {
  return section.kind === 'partners' || section.kind === 'testimonials' || section.kind === 'projects'
    ? 'light'
    : 'dark';
}

function renderSection(section: PageSection) {
  switch (section.kind) {
    case 'hero': return <Hero {...section} />;
    case 'heading': return <PageHeading {...section} />;
    case 'split-intro': return <SplitIntro {...section} />;
    case 'bento': return <Bento {...section} />;
    case 'features': return <FeatureList {...section} />;
    case 'partners': return <Partners {...section} />;
    case 'testimonials': return <Testimonials {...section} />;
    case 'projects': return <Projects {...section} />;
    case 'media': return <MediaFeature {...section} />;
    case 'enquiry': return <Enquiry {...section} />;
    case 'process': return <Process {...section} />;
    case 'faq': return <Faq {...section} />;
    case 'cta': return <CallToAction {...section} />;
    case 'contact-prompt': return <CallToAction id={section.id} {...contactPrompt} />;
  }
}

export function PageView({ page }: { page: PageContent }) {
  const blocks = page.blocks;
  const hero = blocks[0];
  const serviceAction = hero?.kind === 'hero'
    ? hero.actions.find(action => action.href.startsWith('/contact?service='))
    : undefined;
  const projectForm = blocks.find(block => block.kind === 'enquiry' && block.id !== 'careers-apply');
  const enquiryHref = projectForm ? '#enquiry-form' : serviceAction?.href;
  const rendered: React.ReactNode[] = [];

  for (let index = 0; index < blocks.length; index++) {
    const section = blocks[index];
    const prev = index > 0 ? blocks[index - 1] : null;
    const next = index + 1 < blocks.length ? blocks[index + 1] : null;
    const prevTone = prev ? getSectionTone(prev) : null;
    const currTone = getSectionTone(section);
    const transitionDir =
      prevTone && prevTone !== currTone
        ? prevTone === 'dark'
          ? 'dark-to-light'
          : 'light-to-dark'
        : null;

    if (
      section.kind === 'split-intro' &&
      section.id === 'point-of-view' &&
      next?.kind === 'bento' &&
      next.id === 'capabilities'
    ) {
      rendered.push(
        <Fragment key={`${section.id}-splash-zone`}>
          {transitionDir && <ScrollGradientWaveTransition direction={transitionDir} />}
          <div className="pov-splash-zone">
            <SplashCursor
              className="pov-splash-cursor"
              rainbow
              size={1}
              force={1}
              swirl={3}
              trail={1}
              clickSplash
              contained
              zIndex={0}
            />
            <SplitIntro {...section} suppressSplash />
            <BentoIntro {...next} />
          </div>
          <BentoShowcase {...next} />
        </Fragment>
      );
      index++; // consumed next (bento)
      continue;
    }

    rendered.push(
      <Fragment key={section.id}>
        {transitionDir && <ScrollGradientWaveTransition direction={transitionDir} />}
        {renderSection(section)}
      </Fragment>
    );
  }

  return <>
    <SiteNav logo={logoSource()} />
    <main id="main-content">{rendered}</main>
    <SiteFooter enquiryHref={enquiryHref} />
  </>;
}
