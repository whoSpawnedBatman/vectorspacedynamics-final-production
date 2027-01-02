import { MaintenanceView } from '../../components/layout/maintenance-view';
import { SiteNav } from '../../components/layout/nav';
import { MAINTENANCE } from '../../content/maintenance';
import { SiteFooter } from '../../components/layout/footer';
import { OrbitalSunrise } from '../../components/effects/orbital-sunrise';
import { ButtonLink } from '../../components/ui/ui';
import { logoSource } from '../../components/ui/site-assets';
import { pageMetadata } from '../../content/metadata';
import researchContent from '../../content/pages/research';

export const metadata = pageMetadata(researchContent.meta, '/research', 'route-research-hero');

const DISCIPLINES = [
  {
    title: 'Systems that survive real conditions',
    description:
      'In client work that means load, outages and bad data. Further out it means hardware that cannot be repaired once it is up.',
  },
  {
    title: 'Automation that has to be trusted',
    description:
      'Every model we ship has a defined failure path. At distance, an unexplained wrong answer is not a bug report. It is a loss.',
  },
  {
    title: 'Software that cannot afford to guess',
    description:
      'Deterministic where it matters, documented for whoever inherits it, and tested against the conditions it will actually meet.',
  },
];

export default function ResearchPage() {
  if (MAINTENANCE) return <MaintenanceView />;
  return (
    <>
      <SiteNav logo={logoSource()} />
      <main id="main-content" className="research-page">
        <section className="section research-hero scheme-space" aria-labelledby="research-hero-title">
          <div className="research-hero__backdrop" aria-hidden="true">
            <OrbitalSunrise className="research-hero__canvas" />
            <div className="research-hero__scrim" />
          </div>

          <div className="site-container research-hero__inner">
            <div className="research-hero__content">
              <p className="research-hero__eyebrow">OUR VISION</p>
              <h1 id="research-hero-title" className="research-hero__title">
                Our ambitions
                <br />
                extend beyond Earth.
              </h1>
              <p className="research-hero__copy">
                Today, we build software and AI systems for businesses. Our long-term goal is to
                bring that engineering experience to space research.
              </p>
            </div>
          </div>
        </section>

        <section className="section research-disciplines scheme-dark" aria-labelledby="research-disciplines-title">
          <div className="site-container">
            <div className="research-disciplines__header">
              <h2 id="research-disciplines-title" className="research-disciplines__title">
                Three disciplines, one standard.
              </h2>
              <p className="research-disciplines__lead">
                The same three questions decide whether a client system holds up and whether anything
                built for space would. This is a direction we are working toward, not a service we
                offer today.
              </p>
            </div>

            <div className="research-disciplines__grid">
              {DISCIPLINES.map((item) => (
                <article key={item.title} className="research-discipline-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section research-cta scheme-dark" aria-labelledby="research-cta-title">
          <div className="site-container">
            <div className="call-to-action">
              <h2 id="research-cta-title">
                Working on something in this direction? We would like to hear about it.
              </h2>
              <div className="prose-width">
                <p>
                  We are interested in people and organisations doing serious work in this space,
                  and in problems that overlap with what we build. No pitch either way.
                </p>
              </div>
              <div className="cta-actions">
                <ButtonLink href="/contact" variant="primary">
                  Start a conversation
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
