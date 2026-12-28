import { brand } from '../../content/site';
import { TransitionLink } from '../animations/page-transition';

export function Logo({ src, footer = false }: { src: string; footer?: boolean }) {
  return <TransitionLink href="/" className={footer ? 'brand-mark brand-mark--footer' : 'brand-mark'} aria-label={brand.homeLabel}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt="" width={71} height={36} />
  </TransitionLink>;
}

