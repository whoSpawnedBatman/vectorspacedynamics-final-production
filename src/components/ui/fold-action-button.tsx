'use client';

import type { MouseEvent } from 'react';
import { usePageTransition } from '../animations/page-transition';
import './action-button.css';

export function FoldActionButton({
  href,
  label,
  variant = 'primary',
  tabIndex,
}: {
  href: string;
  label: string;
  variant?: 'primary' | 'outline' | 'neutral';
  tabIndex?: number;
}) {
  const transition = usePageTransition();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !href.startsWith('/') ||
      href.startsWith('//')
    ) {
      return;
    }

    event.preventDefault();
    if (transition) {
      transition.navigate(href);
    } else {
      window.location.assign(href);
    }
  }

  return (
    <a
      href={href}
      tabIndex={tabIndex}
      className={`sliding-btn sliding-btn--${variant}`}
      onMouseEnter={() => {
        if (href.startsWith('/') && !href.startsWith('//')) {
          transition?.prefetch(href);
        }
      }}
      onClick={handleClick}
    >
      <span className="sliding-btn__label">{label}</span>
      <span className="sliding-btn__icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 8h10.5" />
          <path d="M9 4l4 4-4 4" />
        </svg>
      </span>
    </a>
  );
}
