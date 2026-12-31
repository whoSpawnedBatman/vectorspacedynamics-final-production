import { notFound } from 'next/navigation';
import { PageView } from '../../components/sections/page-view';
import { pageMetadata, siteOrigin } from '../../content/metadata';
import { pages } from '../../content/pages';

type RouteProps = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages)
    .filter((path) => path !== '/' && path !== '/research')
    .map((path) => ({ slug: path.slice(1).split('/') }));
}

async function resolvePage(params: RouteProps['params']) {
  const { slug } = await params;
  const path = '/' + slug.join('/');
  const page = pages[path];
  if (!page) notFound();
  return { page, path };
}

export async function generateMetadata({ params }: RouteProps) {
  const { page, path } = await resolvePage(params);
  const hero = page.blocks[0];
  return pageMetadata(page.meta, path, hero?.kind === 'hero' ? hero.image : undefined);
}

export default async function InteriorPage({ params }: RouteProps) {
  const { page, path } = await resolvePage(params);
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
