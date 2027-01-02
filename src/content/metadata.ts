import type { Metadata } from 'next';
import type { PageContent } from '../types/types';
import { MAINTENANCE, PUBLIC_DURING_MAINTENANCE } from './maintenance';
import { photographs, type PhotoKey } from './media';

// Only a configured public origin can identify the canonical site.
const origin = process.env.SITE_URL?.trim();
export const siteOrigin = origin ? new URL(origin).origin : undefined;
const preview = process.env.VSD_SHOW_EXAMPLES === 'true' || process.env.VERCEL_ENV === 'preview';
const placeholderPaths = new Set(['/selected-work', '/partners']);

export function pageMetadata({ title, description }: PageContent['meta'], path: string, image?: PhotoKey): Metadata {
  const canonical = siteOrigin && new URL(path, siteOrigin).href;
  const photo = image && photographs[image];
  const images = siteOrigin && photo
    ? [{ url: new URL(photo.src, siteOrigin).href, alt: photo.alt, width: photo.width, height: photo.height }]
    : undefined;
  const isMaintenancePage = MAINTENANCE && !PUBLIC_DURING_MAINTENANCE.has(path);
  const robots = preview || isMaintenancePage
    ? { index: false, follow: false }
    : placeholderPaths.has(path)
      ? { index: false, follow: true }
      : undefined;
  return {
    title,
    description,
    ...(robots && { robots }),
    ...(canonical && { alternates: { canonical } }),
    openGraph: { title, description, type: 'website', siteName: 'Vector Space Dynamics', url: canonical, images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  };
}
