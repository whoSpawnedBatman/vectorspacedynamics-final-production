/* eslint-disable @next/next/no-img-element */
import { photographs, projectPlaceholder, type PhotoAsset, type PhotoKey } from '../../content/media';
import type { Action, Intro, Item, PageSection } from '../../types/types';
import { ContactForms } from '../forms/forms';
import SplashCursor from '../effects/splash-cursor';
import { OrbitalSunrise } from '../effects/orbital-sunrise';
import { PartnerMarks } from '../ui/site-assets';
import { ResearchReveal } from '../animations/research-reveal';
import { OurVisionSection } from './our-vision-section';
import { ServicesShowcase, type ServiceScene } from './services-showcase';
import { ButtonLink, Section } from '../ui/ui';

type Block<K extends PageSection['kind']> = Extract<PageSection, { kind: K }>;
type HeadingProps = Intro & { id: string };

function Copy({ paragraphs, className = 'prose-width' }: { paragraphs: string[]; className?: string }) {
  return <div className={className}>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>;
}

function Photo({ image, className, priority = false }: { image: PhotoKey; className?: string; priority?: boolean }) {
  const asset: PhotoAsset = photographs[image];
  const imgProps = {
    src: asset.src,
    alt: asset.alt,
    width: asset.width,
    height: asset.height,
    className,
    style: asset.objectPosition ? { objectPosition: asset.objectPosition } : undefined,
    loading: priority ? 'eager' as const : 'lazy' as const,
    fetchPriority: priority ? 'high' as const : undefined,
    decoding: priority ? 'sync' as const : 'async' as const,
  };
  if (asset.srcSet) {
    return (
      <picture>
        {asset.mobileSrcSet && (
          <source media="(max-width: 767px)" srcSet={asset.mobileSrcSet} sizes="100vw" type="image/webp" />
        )}
        <source srcSet={asset.srcSet} sizes={asset.sizes} type="image/webp" />
        <img {...imgProps} />
      </picture>
    );
  }
  return <img {...imgProps} />;
}

export function Hero({ id, title, copy, image, actions, variant, fade }: Block<'hero'>) {
  const centered = variant === 'home';
  return <section data-motion-section={id} className={`section hero hero--${variant} scheme-${centered ? 'dark' : 'space'}`} aria-labelledby={id}>
    <div className={`hero-media section-media hero-media--${fade}`}><Photo image={image} priority /></div>
    <div className={`site-container section-content relative flex flex-col ${centered ? 'items-center text-center' : 'items-start'}`}>
      <h1 id={id} className={centered ? 'home-headline' : undefined}>{centered
        ? title.split(/ (?=the team\b|have\.$)/).map((line, index) => <span key={line}>{index > 0 && ' '}{line}</span>)
        : title}</h1>
      <Copy paragraphs={copy} className="hero-description" />
      <div className="hero-actions">
        {actions.map(({ label, href }, index) =>
          <ButtonLink key={href} href={href} variant={index ? 'outline' : 'primary'}>{label}</ButtonLink>)}
      </div>
    </div>
  </section>;
}

export function PageHeading({ id, title, copy }: HeadingProps) {
  return <Section headingId={id} className="section--nav-offset">
    <div className="centered-heading">
      <h1 id={id}>{title}</h1>
      <Copy paragraphs={copy} className="prose-width heading-copy" />
    </div>
  </Section>;
}

export function SplitIntro({ id, title, copy, bullets, image, suppressSplash }: HeadingProps & { bullets?: { icon: string; label: string }[]; image?: PhotoKey; suppressSplash?: boolean }) {
  const backdrop = id === 'point-of-view' && !suppressSplash
    ? <SplashCursor
      className="pov-splash-cursor"
      rainbow
      size={1}
      force={1}
      swirl={3}
      trail={1}
      clickSplash
      contained
      zIndex={-1}
    />
    : image && (
      <div className="section-media pov-media" aria-hidden="true">
        <Photo image={image} />
        <div className="section-scrim section-scrim--pov" />
      </div>
    );
  return <Section headingId={id} backdrop={backdrop}>
    <SplitHeading id={id} title={title} copy={copy} bullets={bullets} />
  </Section>;
}

function SplitHeading({ id, title, copy, bullets }: HeadingProps & { bullets?: { icon: string; label: string }[] }) {
  return <div className="split viewpoint">
    <h2 id={id}>{title}</h2>
    <div>
      <Copy paragraphs={copy} />
      {!!bullets?.length && <ul className="icon-list">
        {bullets.map(({ icon, label }) => <li key={label}>
          <span className="material-symbols about-symbols" aria-hidden="true">{icon}</span><span>{label}</span>
        </li>)}
      </ul>}
    </div>
  </div>;
}

export function BentoIntro({ id, title, copy, action }: Block<'bento'>) {
  return (
    <Section headingId={id} className="service-intro-section">
      <div className="centered-heading">
        <h2 id={id}>{title}</h2>
        <Copy paragraphs={copy} />
        <ButtonLink href={action.href} variant="outline">{action.label}</ButtonLink>
      </div>
    </Section>
  );
}

export function BentoShowcase({ items }: Block<'bento'>) {
  const scenes: ServiceScene[] = items.map((item) => ({
    id: item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title: item.title,
    description: item.description,
    cta: item.action,
    visual: {
      type: 'image',
      imageKey: item.image,
    },
  }));
  return <ServicesShowcase scenes={scenes} />;
}

export function Bento(props: Block<'bento'>) {
  return <>
    <BentoIntro {...props} />
    <BentoShowcase {...props} />
  </>;
}

const PARTNER_PILLARS = [
  {
    title: 'Cloud & Infrastructure',
    description: 'Production hosting, storage, observability and security reviews coordinated under one deployment pipeline.',
  },
  {
    title: 'AI & Model Providers',
    description: 'Evaluation harnesses, fallback routing and human approval gates so automation stays predictable in live use.',
  },
  {
    title: 'ERP, Payments & Compliance',
    description: 'Accounting, inventory and payment integrations wired once and reconciled without manual exports.',
  },
] as const;

export function Partners({ id, title, copy, marks, variant, note }: Block<'partners'>) {
  const isHomeShowcase = variant === 'row';
  return <Section headingId={id} tone="light" className="section--medium">
    <div className="partners">
      <div className="partners-heading">
        <h2 id={id}>{title}</h2>
        <Copy paragraphs={copy} />
      </div>
      <PartnerMarks variant={variant} marks={marks} />
      {isHomeShowcase && (
        <div className="partners-showcase-extra">
          <div className="partners-pillars">
            {PARTNER_PILLARS.map((pillar) => (
              <article key={pillar.title} className="partners-pillar">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
          <ButtonLink href="/partners" variant="outline">Explore partners</ButtonLink>
        </div>
      )}
      {note && <p className="partners-note prose-width">{note}</p>}
    </div>
  </Section>;
}

export function Testimonials({ id, title, copy, items, note }: Block<'testimonials'>) {
  return <Section headingId={id} tone="light">
    <div className="section-stack">
      <SplitHeading id={id} title={title} copy={copy} />
      <div className="testimonial-grid">
        {items.map((item, index) => (
          <figure className="testimonial-card" key={`${item.author}-${index}`}>
            {item.placeholder && (
              <span className="testimonial-badge">Placeholder {String(index + 1).padStart(2, '0')}</span>
            )}
            <blockquote className="testimonial-quote">
              <p>{item.quote}</p>
            </blockquote>
            <figcaption className="testimonial-meta">
              <span className="testimonial-author">{item.author}</span>
              <span className="testimonial-role">{item.role}, {item.organization}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {note && <p className="testimonial-note prose-width">{note}</p>}
    </div>
  </Section>;
}

export function Projects({ id, title, copy, action, items }: Block<'projects'>) {
  return <Section headingId={id} tone="light">
    <div className="section-stack">
      <div className="work-heading">
        <div className="intro-copy"><h2 id={id}>{title}</h2><Copy paragraphs={copy} /></div>
        {action && <ButtonLink href={action.href} variant="outline">{action.label}</ButtonLink>}
      </div>
      <div className="project-grid">
        {items.map(item => <article className="project" key={item.title}>
          {item.image
            ? <div className="project-media"><Photo image={item.image} /></div>
            : <img src={projectPlaceholder} alt="" width={640} height={360} loading="lazy" />}
          <FeatureCopy {...item} />
        </article>)}
      </div>
    </div>
  </Section>;
}

export function MediaFeature({ id, title, copy, image, position }: Block<'media'>) {
  if (id === 'research-direction') {
    return <OurVisionSection id={id} />;
  }

  const content = <div className={`split research research--image-${position}`}>
    <div className="intro-copy">
      <h2 id={id}>{title}</h2>
      <Copy paragraphs={copy} className="prose-width research-copy" />
    </div>
    <Photo image={image} className="research-image" />
  </div>;

  return <Section headingId={id}>
    {content}
  </Section>;
}

export function Enquiry({ id, title, copy, form, lead }: Block<'enquiry'>) {
  const Heading = lead ? 'h1' : 'h2';
  return <Section
    headingId={id}
    tone="dark"
    className={`enquiry-section${lead ? ' section--nav-offset' : ''}`}
  >
    <div className="split enquiry">
      <div className="intro-copy enquiry-intro">
        <Heading id={id} className="enquiry-heading">{title}</Heading>
        <Copy paragraphs={copy} />
      </div>
      <div className="enquiry-glass">
        <ContactForms kind="enquiry" copy={form} />
      </div>
    </div>
  </Section>;
}

function FeatureCopy({ title, description }: Item) {
  return <div className="feature-copy"><h3>{title}</h3><p className="prose-width">{description}</p></div>;
}

export function FeatureList(section: Block<'features'>) {
  const { id, title, copy, variant } = section;
  return <Section headingId={id}>
    <div className="section-stack">
      <SplitHeading id={id} title={title} copy={copy} />
      {variant === 'illustrated'
        ? <div className="illustrated-list">{section.items.map(item =>
          <article className="split illustrated-row" key={item.title}>
            <Photo image={item.image} className="illustration" />
            <div className="illustrated-copy">
              <FeatureCopy title={item.title} description={item.description} />
              <ButtonLink href={item.action.href} variant="text">{item.action.label}</ButtonLink>
            </div>
          </article>)}</div>
        : <div className={`feature-list feature-list--${variant}`}>
          {section.items.map(item => <article key={item.title}><FeatureCopy {...item} /></article>)}
        </div>}
    </div>
  </Section>;
}

function IntroForProcess({ id, title, copy, stacked }: HeadingProps & { stacked: boolean }) {
  return stacked
    ? <div className="intro-copy"><h2 id={id}>{title}</h2><Copy paragraphs={copy} /></div>
    : <SplitHeading id={id} title={title} copy={copy} />;
}

export function Process({ id, title, copy, items, intro }: Block<'process'>) {
  return <Section headingId={id}>
    <div className="section-stack">
      <IntroForProcess id={id} title={title} copy={copy} stacked={intro === 'stacked'} />
      <ol className={`process-list ${items.length === 4 ? 'process-list--four' : ''}`}>
        {items.map((item) => <li key={item.title}>
          <FeatureCopy {...item} />
        </li>)}
      </ol>
    </div>
  </Section>;
}

export function Faq({ id, title, copy, items }: Block<'faq'>) {
  const middle = Math.ceil(items.length / 2);
  return <Section headingId={id}>
    <div className="section-stack">
      <SplitHeading id={id} title={title} copy={copy} />
      <div className="split faq-list">
        {[items.slice(0, middle), items.slice(middle)].map((column, index) => <div key={index}>
          {column.map(item => <details key={item.title}>
            <summary><span>{item.title}</span><span className="material-symbols" aria-hidden="true">keyboard_arrow_down</span></summary>
            <p className="prose-width">{item.description}</p>
          </details>)}
        </div>)}
      </div>
    </div>
  </Section>;
}

export function CallToAction({ id, title, copy, action }: HeadingProps & { action: Action }) {
  return <Section headingId={id}>
    <div className="centered-heading call-to-action">
      <h2 id={id}>{title}</h2>
      <Copy paragraphs={copy} />
      <ButtonLink href={action.href} variant="neutral">{action.label}</ButtonLink>
    </div>
  </Section>;
}
