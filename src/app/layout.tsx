import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { CookieConsentProvider, CookiePreferencesLink } from '../components/consent/cookie-consent';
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

const MAINTENANCE = true;

export default function RootLayout({ children }: { children: ReactNode }) {
  if (MAINTENANCE) {
    return (
      <html lang="en" className={geist.variable}>
        <head>
          <meta name="robots" content="noindex, nofollow" />
        </head>
        <body style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#050507',
          color: '#f5f5f7',
          fontFamily: 'var(--font-geist-sans), system-ui, -apple-system, sans-serif',
          textAlign: 'center',
          padding: '24px',
        }}>
          <CookieConsentProvider>
            <main style={{ maxWidth: 480 }}>
              <p style={{ fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8e9299', margin: '0 0 16px' }}>
                Vector Space Dynamics
              </p>
              <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 500, letterSpacing: '-0.02em', margin: '0 0 12px', lineHeight: 1.15 }}>
                Server under maintenance
              </h1>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: '#a1a6b0', margin: '0 0 20px' }}>
                We are deploying our new site and will be back live shortly.
              </p>
              <div style={{ fontSize: 13, color: '#8e9299' }}>
                <CookiePreferencesLink />
              </div>
            </main>
          </CookieConsentProvider>
        </body>
      </html>
    );
  }
  return (
    <html lang="en" className={geist.variable}>
      <head>
        <style>{fontFaceRules()}</style>
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SmoothScroll>
          <CookieConsentProvider>
            <PageTransitionProvider>{children}</PageTransitionProvider>
          </CookieConsentProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
