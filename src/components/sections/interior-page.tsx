import { MaintenanceView } from '../layout/maintenance-view';
import { PageView } from './page-view';
import { MAINTENANCE, PUBLIC_DURING_MAINTENANCE } from '../../content/maintenance';
import { pageMetadata, siteOrigin } from '../../content/metadata';
import { pages } from '../../content/pages';

export function interiorMetadata(path: string) {
  const page = pages[path];
  const hero = page.blocks[0];
  return pageMetadata(page.meta, path, hero?.kind === 'hero' ? hero.image : undefined);
}

export function InteriorPage({ path }: { path: string }) {
  if (MAINTENANCE && !PUBLIC_DURING_MAINTENANCE.has(path)) {
    return <MaintenanceView />;
  }
  const page = pages[path];
  const serviceName = page.meta.title.split(' | ')[0];
  const jsonLd: Record<string, unknown>[] = [];
  if (path.startsWith('/services/')) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: serviceName,
      description: page.meta.description,
      url: siteOrigin && new URL(path, siteOrigin).href,
      provider: { '@type': 'Organization', name: 'Vector Space Dynamics', url: siteOrigin },
    });
  }
  if (path === '/services' || path.startsWith('/services/')) {
    const items = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteOrigin && new URL('/', siteOrigin).href },
      { '@type': 'ListItem', position: 2, name: 'Services', item: siteOrigin && new URL('/services', siteOrigin).href },
    ];
    if (path.startsWith('/services/')) {
      items.push({ '@type': 'ListItem', position: 3, name: serviceName, item: siteOrigin && new URL(path, siteOrigin).href });
    }
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }
  return <>
    {jsonLd.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
    }} />}
    <PageView page={page} />
  </>;
}
