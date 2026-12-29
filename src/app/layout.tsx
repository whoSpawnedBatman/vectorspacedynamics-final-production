import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { PageTransitionProvider } from '../components/animations/page-transition';
import { SmoothScroll } from '../components/animations/smooth-scroll';
import { fontFaceRules } from '../components/ui/site-assets';
import '../styles/globals.css';

const geist = localFont({
  src: '../../public/fonts/geist-latin.woff2',
  weight: '100 900',
  variable: '--font-geist-sans',
  display: 'swap',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        <style>{fontFaceRules()}</style>
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SmoothScroll>
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
