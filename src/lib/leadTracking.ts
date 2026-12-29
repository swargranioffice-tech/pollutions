const LANDING_KEY = 'pc_landing_page';
const SOURCE_KEY = 'pc_lead_source';

function sanitizeTrackingValue(value: string, maxLen: number): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

/**
 * Capture initial landing page and lead source once per browser session.
 * Uses only client sessionStorage (no tracking cookies, no PII, no third-party scripts).
 */
export function initLeadAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    if (!window.sessionStorage.getItem(LANDING_KEY)) {
      const path = window.location.pathname || '/';
      window.sessionStorage.setItem(LANDING_KEY, sanitizeTrackingValue(path, 160));
    }
    if (!window.sessionStorage.getItem(SOURCE_KEY)) {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get('utm_source');
      const utmMedium = params.get('utm_medium');
      const utmCampaign = params.get('utm_campaign');
      let source = 'direct';
      if (utmSource) {
        const parts = [utmSource, utmMedium, utmCampaign].filter(Boolean).join('/');
        source = `utm:${parts}`;
      } else if (document.referrer) {
        try {
          const refHost = new URL(document.referrer).hostname;
          if (refHost && refHost !== window.location.hostname) {
            source = `ref:${refHost}`;
          }
        } catch {
          source = 'direct';
        }
      }
      window.sessionStorage.setItem(SOURCE_KEY, sanitizeTrackingValue(source, 120));
    }
  } catch {
    // sessionStorage unavailable in restricted contexts; ignore safely
  }
}

export function getLeadAttribution(fallbackPath: string): {
  landingPage: string;
  leadSource: string;
} {
  if (typeof window === 'undefined') {
    return { landingPage: fallbackPath || '/', leadSource: 'direct' };
  }
  try {
    const landingPage = window.sessionStorage.getItem(LANDING_KEY) || fallbackPath || '/';
    const leadSource = window.sessionStorage.getItem(SOURCE_KEY) || 'direct';
    return {
      landingPage: landingPage.startsWith('/') ? landingPage : '/',
      leadSource,
    };
  } catch {
    return { landingPage: fallbackPath || '/', leadSource: 'direct' };
  }
}
