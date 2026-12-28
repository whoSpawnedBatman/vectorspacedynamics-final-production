import type { Metadata } from 'next';
import type { PageContent } from '../types/types';

export function pageMetadata({ title, description }: PageContent['meta']): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, type: 'website', siteName: 'Vector Space Dynamics' },
    twitter: { card: 'summary', title, description },
  };
}
