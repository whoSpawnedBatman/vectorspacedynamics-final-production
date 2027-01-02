'use client';

export type ConsentPreferences = {
  version: 1;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export const CONSENT_STORAGE_KEY = 'vsd_cookie_consent_v1';

const GA_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;
const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim().toUpperCase() ?? '';
export const GA_MEASUREMENT_ID = GA_ID_PATTERN.test(rawGaId) ? rawGaId : '';
export const IS_ANALYTICS_CONFIGURED = GA_MEASUREMENT_ID.length > 0;
export const IS_MARKETING_CONFIGURED = false;
export const IS_OPTIONAL_TRACKING_CONFIGURED = IS_ANALYTICS_CONFIGURED || IS_MARKETING_CONFIGURED;

const ALLOWED_SERVICE_CATEGORIES = new Set([
  'ai-automation',
  'custom-software-development',
  'saas-development',
  'erp-crm',
  'web-development',
  'general',
  'careers',
]);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

let scriptInjected = false;
let consentDefaultsInitialized = false;
let lastTrackedPath: string | null = null;

function ensureGtagShim() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    // GA4 expects the real `arguments` object pushed onto dataLayer.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

export function loadConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (
      parsed.version !== 1 ||
      parsed.essential !== true ||
      typeof parsed.analytics !== 'boolean' ||
      typeof parsed.marketing !== 'boolean' ||
      typeof parsed.updatedAt !== 'string'
    ) {
      return null;
    }
    return {
      version: 1,
      essential: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt: parsed.updatedAt,
    };
  } catch {
    return null;
  }
}

export function saveConsent(input: { analytics: boolean; marketing: boolean }): ConsentPreferences {
  const record: ConsentPreferences = {
    version: 1,
    essential: true,
    analytics: Boolean(input.analytics && IS_ANALYTICS_CONFIGURED),
    marketing: false,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage unavailable (e.g. private browsing quota); keep in-memory state only.
    }
  }
  return record;
}

export function clearStoredConsent() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

export function clearAnalyticsCookies() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0]?.trim() ?? '')
    .filter((name) => name === '_ga' || name === '_gid' || name.startsWith('_ga_') || name.startsWith('_gat'));

  if (names.length === 0) return;

  const hostParts = window.location.hostname.split('.');
  const domains: (string | null)[] = [null];
  if (hostParts.length >= 2 && !/^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname)) {
    domains.push(window.location.hostname);
    domains.push(`.${hostParts.slice(-2).join('.')}`);
  }

  for (const name of names) {
    for (const domain of domains) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
    }
  }
}

function getSafePageLocation(pathname?: string): string {
  const cleanPath = pathname
    ? pathname.startsWith('/') ? pathname : `/${pathname}`
    : window.location.pathname;
  return `${window.location.origin}${cleanPath}`;
}

function getSafeReferrer(): string {
  if (!document.referrer) return '';
  try {
    const ref = new URL(document.referrer);
    return ref.origin === window.location.origin
      ? `${ref.origin}${ref.pathname}`
      : ref.origin;
  } catch {
    return '';
  }
}

export function applyAnalyticsConsent(granted: boolean) {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;

  const disableKey = `ga-disable-${GA_MEASUREMENT_ID}` as const;

  if (!granted) {
    window[disableKey] = true;
    lastTrackedPath = null;
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }
    clearAnalyticsCookies();
    return;
  }

  window[disableKey] = false;
  ensureGtagShim();

  if (!consentDefaultsInitialized) {
    // Basic Google Consent Mode: deny everything first, then grant analytics_storage only.
    window.gtag?.('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    consentDefaultsInitialized = true;
  }

  window.gtag?.('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  if (!scriptInjected) {
    window.gtag?.('js', new Date());
    window.gtag?.('config', GA_MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: getSafePageLocation(),
      page_referrer: getSafeReferrer(),
    });

    const existing = document.getElementById('vsd-ga4-script');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'vsd-ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
      document.head.appendChild(script);
    }
    scriptInjected = true;
  }
}

export function trackPageView(pathname: string) {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  const disableKey = `ga-disable-${GA_MEASUREMENT_ID}` as const;
  if (window[disableKey] !== false || typeof window.gtag !== 'function') return;

  const consent = loadConsent();
  if (!consent?.analytics) return;

  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (lastTrackedPath === cleanPath) return;
  lastTrackedPath = cleanPath;

  window.gtag('event', 'page_view', {
    page_path: cleanPath,
    page_location: getSafePageLocation(cleanPath),
    page_referrer: getSafeReferrer(),
    page_title: document.title,
  });
}

export function trackGenerateLead(params: {
  formType: 'project_enquiry' | 'careers_introduction';
  serviceCategory?: string | null;
}) {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  const disableKey = `ga-disable-${GA_MEASUREMENT_ID}` as const;
  if (window[disableKey] !== false || typeof window.gtag !== 'function') return;

  const consent = loadConsent();
  if (!consent?.analytics) return;

  const rawService = (params.serviceCategory ?? '').trim().toLowerCase();
  const safeService = ALLOWED_SERVICE_CATEGORIES.has(rawService)
    ? rawService
    : params.formType === 'careers_introduction'
      ? 'careers'
      : 'general';

  // Intentionally excludes all personal information (names, emails, company, brief).
  window.gtag('event', 'generate_lead', {
    form_type: params.formType,
    service_category: safeService,
  });
}

export function __resetAnalyticsForTests() {
  scriptInjected = false;
  consentDefaultsInitialized = false;
  lastTrackedPath = null;
}
