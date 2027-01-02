'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import {
  IS_ANALYTICS_CONFIGURED,
  IS_MARKETING_CONFIGURED,
  IS_OPTIONAL_TRACKING_CONFIGURED,
  applyAnalyticsConsent,
  clearStoredConsent,
  loadConsent,
  saveConsent,
  trackPageView,
  type ConsentPreferences,
} from '../../lib/analytics';
import './cookie-consent.css';

type ConsentContextValue = {
  consent: ConsentPreferences | null;
  openPreferences: () => void;
  isConfigured: boolean;
};

const ConsentContext = createContext<ConsentContextValue>({
  consent: null,
  openPreferences: () => {},
  isConfigured: IS_OPTIONAL_TRACKING_CONFIGURED,
});

export function useCookieConsent() {
  return useContext(ConsentContext);
}

export function CookiePreferencesLink() {
  const { openPreferences } = useCookieConsent();
  return (
    <button
      type="button"
      className="cookie-footer-btn"
      onClick={openPreferences}
      aria-haspopup="dialog"
    >
      Cookie Preferences
    </button>
  );
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [hydrated, setHydrated] = useState(false);
  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const saved = loadConsent();
    setConsent(saved);
    setDraftAnalytics(Boolean(saved?.analytics && IS_ANALYTICS_CONFIGURED));
    setHydrated(true);

    if (saved?.analytics && IS_ANALYTICS_CONFIGURED) {
      applyAnalyticsConsent(true);
    } else if (IS_ANALYTICS_CONFIGURED) {
      // Ensure GA stays disabled with zero requests until granted.
      applyAnalyticsConsent(false);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || !pathname) return;
    if (consent?.analytics && IS_ANALYTICS_CONFIGURED) {
      trackPageView(pathname);
    }
  }, [hydrated, pathname, consent]);

  const closePreferences = useCallback(() => {
    setPrefsOpen(false);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const openPreferences = useCallback(() => {
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
    setDraftAnalytics(Boolean(consent?.analytics && IS_ANALYTICS_CONFIGURED));
    setPrefsOpen(true);
  }, [consent]);

  useEffect(() => {
    if (!prefsOpen) return;

    const dialog = dialogRef.current;
    const getFocusable = () =>
      dialog
        ? [...dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )]
        : [];

    const first = getFocusable()[0];
    if (first) requestAnimationFrame(() => first.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePreferences();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [prefsOpen, closePreferences]);

  const commitChoice = useCallback(
    (analytics: boolean) => {
      const next = saveConsent({ analytics, marketing: false });
      setConsent(next);
      setDraftAnalytics(next.analytics);
      applyAnalyticsConsent(next.analytics);
      if (next.analytics && pathname) {
        trackPageView(pathname);
      }
      if (prefsOpen) closePreferences();
    },
    [pathname, prefsOpen, closePreferences]
  );

  const handleReset = useCallback(() => {
    clearStoredConsent();
    setConsent(null);
    setDraftAnalytics(false);
    applyAnalyticsConsent(false);
    closePreferences();
  }, [closePreferences]);

  const showBanner =
    hydrated && IS_OPTIONAL_TRACKING_CONFIGURED && consent === null && !prefsOpen;

  return (
    <ConsentContext.Provider value={{ consent, openPreferences, isConfigured: IS_OPTIONAL_TRACKING_CONFIGURED }}>
      {children}

      {showBanner && (
        <div
          className="cookie-banner"
          role="region"
          aria-label="Cookie preferences"
          data-cookie-banner="true"
        >
          <div className="cookie-banner__copy">
            <h2 className="cookie-banner__title">Your privacy choices</h2>
            <p className="cookie-banner__text">
              Essential functionality always runs. Optional analytics stay off unless you choose to
              enable them. You can update your choice any time from Cookie Preferences in the
              footer. Read our <a href="/privacy-policy">Privacy Policy</a>.
            </p>
          </div>
          <div className="cookie-banner__actions">
            <div className="cookie-btn-pair">
              <button
                type="button"
                className="cookie-btn"
                onClick={() => commitChoice(false)}
                data-cookie-action="reject"
              >
                Reject optional
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--primary"
                onClick={() => commitChoice(true)}
                data-cookie-action="accept"
              >
                Accept all
              </button>
            </div>
            <button
              type="button"
              className="cookie-link-btn"
              onClick={openPreferences}
              data-cookie-action="manage"
            >
              Manage preferences
            </button>
          </div>
        </div>
      )}

      {prefsOpen && (
        <div
          className="cookie-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreferences();
          }}
        >
          <div
            ref={dialogRef}
            className="cookie-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-title"
            data-cookie-dialog="true"
          >
            <div className="cookie-dialog__header">
              <div>
                <h2 id="cookie-prefs-title" className="cookie-dialog__title">
                  Cookie Preferences
                </h2>
                <p className="cookie-dialog__subtitle">
                  Control how optional storage and analytics operate on Vector Space Dynamics.
                  Closing this window does not grant consent.
                </p>
              </div>
              <button
                type="button"
                className="cookie-dialog__close"
                onClick={closePreferences}
                aria-label="Close cookie preferences"
              >
                ×
              </button>
            </div>

            <div className="cookie-categories">
              <section className="cookie-category" aria-labelledby="cat-essential">
                <div className="cookie-category__row">
                  <h3 id="cat-essential" className="cookie-category__name">Essential</h3>
                  <span className="cookie-badge">Always active</span>
                </div>
                <p className="cookie-category__desc">
                  Required for core website operation, security, and saving your privacy choices.
                  Cannot be disabled.
                </p>
              </section>

              <section className="cookie-category" aria-labelledby="cat-analytics">
                <div className="cookie-category__row">
                  <h3 id="cat-analytics" className="cookie-category__name">Analytics</h3>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={IS_ANALYTICS_CONFIGURED ? draftAnalytics : false}
                    aria-labelledby="cat-analytics"
                    className="cookie-switch"
                    disabled={!IS_ANALYTICS_CONFIGURED}
                    onClick={() => setDraftAnalytics((prev) => !prev)}
                    data-cookie-toggle="analytics"
                  />
                </div>
                <p className="cookie-category__desc">
                  {IS_ANALYTICS_CONFIGURED
                    ? 'Helps us understand page visits and enquiry counts in aggregate using Google Analytics 4 (basic Consent Mode). Personal details such as names, emails, or project briefs are never sent.'
                    : 'Optional aggregate website analytics. No analytics scripts are currently active on this site.'}
                </p>
                {!IS_ANALYTICS_CONFIGURED && (
                  <p className="cookie-category__status">
                    Not currently active — analytics tracking is disabled on this site.
                  </p>
                )}
              </section>

              <section className="cookie-category" aria-labelledby="cat-marketing">
                <div className="cookie-category__row">
                  <h3 id="cat-marketing" className="cookie-category__name">Marketing</h3>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={false}
                    aria-labelledby="cat-marketing"
                    className="cookie-switch"
                    disabled={!IS_MARKETING_CONFIGURED}
                    onClick={() => {}}
                    data-cookie-toggle="marketing"
                  />
                </div>
                <p className="cookie-category__desc">
                  Used for advertising or remarketing measurement. Google Ads tracking remains
                  disabled.
                </p>
                <p className="cookie-category__status">
                  No marketing or advertising trackers are currently active.
                </p>
              </section>
            </div>

            <p className="cookie-dialog__note">
              You can change or withdraw your consent at any time. For more details, see our{' '}
              <a href="/privacy-policy">Privacy Policy</a>.
            </p>

            <div className="cookie-dialog__footer">
              {IS_OPTIONAL_TRACKING_CONFIGURED ? (
                <>
                  <button
                    type="button"
                    className="cookie-btn"
                    onClick={() => commitChoice(false)}
                    data-cookie-modal-action="reject"
                  >
                    Reject optional
                  </button>
                  <button
                    type="button"
                    className="cookie-btn"
                    onClick={() => commitChoice(draftAnalytics)}
                    data-cookie-modal-action="save"
                  >
                    Save preferences
                  </button>
                  <button
                    type="button"
                    className="cookie-btn cookie-btn--primary"
                    onClick={() => commitChoice(true)}
                    data-cookie-modal-action="accept"
                  >
                    Accept all
                  </button>
                </>
              ) : (
                <>
                  {consent && (
                    <button
                      type="button"
                      className="cookie-btn"
                      onClick={handleReset}
                      data-cookie-modal-action="reset"
                    >
                      Clear saved preference
                    </button>
                  )}
                  <button
                    type="button"
                    className="cookie-btn cookie-btn--primary"
                    onClick={closePreferences}
                    data-cookie-modal-action="close"
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </ConsentContext.Provider>
  );
}
