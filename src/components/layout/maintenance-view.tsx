import { CookiePreferencesLink } from '../consent/cookie-consent';

export function MaintenanceView() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      placeItems: 'center',
      background: '#050507',
      color: '#f5f5f7',
      fontFamily: 'var(--font-geist-sans), system-ui, -apple-system, sans-serif',
      textAlign: 'center',
      padding: '24px',
    }}>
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
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 18px', fontSize: 13, color: '#8e9299' }}>
          <a href="/privacy-policy" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            Privacy Policy
          </a>
          <a href="/terms-and-conditions" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            Terms and Conditions
          </a>
          <CookiePreferencesLink />
        </div>
      </main>
    </div>
  );
}
