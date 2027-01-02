import type { MetadataRoute } from 'next';
import { siteOrigin } from '../content/metadata';
import { pages } from '../content/pages';

// Remove /privacy-policy and /terms-and-conditions here once draft legal copy is approved.
const excludedPaths = new Set(['/selected-work', '/partners', '/privacy-policy', '/terms-and-conditions']);

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return Object.keys(pages)
    .filter((path) => !excludedPaths.has(path))
    .map((path) => ({ url: new URL(path, siteOrigin).href }));
}
