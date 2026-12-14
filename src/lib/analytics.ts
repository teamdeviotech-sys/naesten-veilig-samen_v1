import { hasAnalyticsConsent } from "@/lib/consent";

// Analytics hooks. No tracker is loaded by this site yet: once Naesten chooses a tool, connect it
// in `deliver` below. Events are dropped unless the visitor accepted analytics cookies.
// Never pass quiz answers, names, document details or other personal data as properties.

export type AnalyticsEvent =
  | "registration_cta_click"
  | "login_click"
  | "quiz_start"
  | "quiz_complete"
  | "demo_interaction"
  | "pricing_interaction"
  | "contact_submit";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function deliver(event: AnalyticsEvent, props: Props) {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...props });
}

export function track(event: AnalyticsEvent, props: Props = {}) {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;
  deliver(event, props);
}
