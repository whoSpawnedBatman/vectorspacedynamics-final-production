import { MaintenanceView } from '../components/layout/maintenance-view';
import { PageView } from '../components/sections/page-view';
import { MAINTENANCE } from '../content/maintenance';
import home from '../content/pages/home';
import { pageMetadata, siteOrigin } from '../content/metadata';

export const metadata = pageMetadata(home.meta, '/', 'home-hero');

export default function HomePage() {
  if (MAINTENANCE) return <MaintenanceView />;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Vector Space Dynamics',
      alternateName: ['VectorSpace', 'Vector Space', 'VSD'],
      description: home.meta.description,
      ...(siteOrigin && { url: siteOrigin }),
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Vector Space Dynamics',
      alternateName: ['VectorSpace', 'VSD'],
      ...(siteOrigin && { url: siteOrigin }),
    },
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
    }} />
    <PageView page={home} />
  </>;
}
