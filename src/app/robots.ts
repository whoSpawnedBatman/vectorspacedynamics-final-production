import type { MetadataRoute } from 'next';
import { siteOrigin } from '../content/metadata';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: siteOrigin && new URL('/sitemap.xml', siteOrigin).href,
  };
}
