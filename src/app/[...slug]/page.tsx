import { notFound } from 'next/navigation';
import { PageView } from '../../components/sections/page-view';
import { pageMetadata } from '../../content/metadata';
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
  const page = pages['/' + slug.join('/')];
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: RouteProps) {
  return pageMetadata((await resolvePage(params)).meta);
}

export default async function InteriorPage({ params }: RouteProps) {
  return <PageView page={await resolvePage(params)} />;
}
