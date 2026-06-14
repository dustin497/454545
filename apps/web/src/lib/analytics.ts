import type { AnalyticsEventType, UtmParams } from "@secretlayer/shared";
import { captureUtmFromUrl, getStoredUtm } from "./utm";

let initialized = false;

function loadPlausible(domain: string) {
  if (document.querySelector(`script[data-domain="${domain}"]`)) return;
  const script = document.createElement("script");
  script.defer = true;
  script.dataset.domain = domain;
  script.src = "https://plausible.io/js/script.js";
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  captureUtmFromUrl();

  const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
  if (plausibleDomain) loadPlausible(plausibleDomain);

  trackEvent("page_view", { path: window.location.pathname });
}

export async function trackEvent(
  type: AnalyticsEventType,
  metadata?: Record<string, string>,
): Promise<void> {
  const utm = getStoredUtm();
  const payload = {
    type,
    path: window.location.pathname,
    utm,
    referrer: document.referrer || "direct",
    metadata,
  };

  try {
    await fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Analytics should never block UX
  }

  const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
  if (plausibleDomain && typeof window !== "undefined") {
    const w = window as Window & { plausible?: (name: string, opts?: { props: Record<string, string> }) => void };
    w.plausible?.(type, { props: { ...utm, ...metadata } });
  }
}

export function getAttribution(): UtmParams {
  return getStoredUtm();
}
