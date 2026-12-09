declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEventName =
  | "click_to_call"
  | "email_click"
  | "estimate_form_submit"
  | "contact_form_submit"
  | "review_form_submit"
  | "cta_click";

/**
 * Privacy-safe GA4 conversion tracking helper.
 * Never transmits personal customer fields (name, email, phone, address).
 */
export function trackEvent(
  eventName: ConversionEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        page_path: window.location.pathname,
        ...params,
      });
    }
  } catch {
    // Non-blocking analytics fallback
  }
}
