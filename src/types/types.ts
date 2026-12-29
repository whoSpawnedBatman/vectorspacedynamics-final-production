import type { PhotoKey } from '../content/media';

export type Action = { label: string; href: string };
export type Intro = { title: string; copy: string[] };
export type Item = { title: string; description: string; image?: PhotoKey; category?: string };
export type IllustratedItem = Item & { image: PhotoKey; action: Action; examples?: string[] };
export type EnquiryCopy = { briefLabel: string; submitLabel?: string; error: string; note?: string };
export type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
  organization: string;
  placeholder?: boolean;
};

type Section =
  | (Intro & { kind: 'hero'; image: PhotoKey; actions: Action[]; variant: 'home' | 'viewport' | 'compact'; fade: 'soft' | 'linear' })
  | (Intro & { kind: 'heading' })
  | (Intro & { kind: 'split-intro'; bullets?: { icon: string; label: string }[]; image?: PhotoKey })
  | (Intro & { kind: 'bento'; action: Action; items: IllustratedItem[] })
  | (Intro & { kind: 'features'; variant: 'illustrated'; items: IllustratedItem[] })
  | (Intro & { kind: 'features'; variant: 'two' | 'three' | 'cards' | 'ruled'; items: Item[] })
  | (Intro & { kind: 'partners'; variant: 'row' | 'grid'; marks: number[]; note?: string })
  | (Intro & { kind: 'testimonials'; items: TestimonialItem[]; note?: string })
  | (Intro & { kind: 'projects'; action?: Action; items: Item[] })
  | (Intro & { kind: 'media'; image: PhotoKey; position: 'left' | 'right' })
  | (Intro & { kind: 'enquiry'; lead?: boolean; form: EnquiryCopy })
  | (Intro & { kind: 'process'; items: Item[]; intro?: 'stacked' })
  | (Intro & { kind: 'faq'; items: Item[] })
  | (Intro & { kind: 'cta'; action: Action })
  | { kind: 'contact-prompt' };

export type PageSection = Section & { id: string };
export type PageContent = { meta: { title: string; description: string }; blocks: PageSection[] };
