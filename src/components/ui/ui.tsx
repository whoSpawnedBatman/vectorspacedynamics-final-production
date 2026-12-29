import type { ReactNode } from 'react';
import { FoldActionButton } from './fold-action-button';

type Tone = 'dark' | 'light' | 'amber';

export function Section({ children, headingId, tone = 'dark', className = '', backdrop }: {
  children: ReactNode; headingId: string; tone?: Tone; className?: string; backdrop?: ReactNode;
}) {
  const sectionId = ["capabilities", "project-enquiry"].includes(headingId) ? headingId : undefined;
  return <section id={sectionId} aria-labelledby={sectionId ? headingId + "-title" : headingId} data-motion-section={headingId} className={`section scheme-${tone} ${className}`}>
    {backdrop}
    <div className="site-container section-content">{children}</div>
  </section>;
}

export function ButtonLink({ href, children, variant = 'primary', tabIndex }: {
  href: string; children: ReactNode; variant?: 'primary' | 'outline' | 'text' | 'neutral'; tabIndex?: number;
}) {
  if (variant === 'text' || typeof children !== 'string') {
    return <a href={href} className={`button button--${variant}`} tabIndex={tabIndex}>{children}</a>;
  }
  return <FoldActionButton href={href} label={children} variant={variant} tabIndex={tabIndex} />;
}
