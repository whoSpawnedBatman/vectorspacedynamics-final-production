import type { MetadataRoute } from 'next';
import { siteOrigin } from '../content/metadata';
import { pages } from '../content/pages';

const excludedPaths = new Set(['/selected-work', '/partners']);

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return Object.keys(pages)
    .filter((path) => !excludedPaths.has(path))
    .map((path) => ({ url: new URL(path, siteOrigin).href }));
}
