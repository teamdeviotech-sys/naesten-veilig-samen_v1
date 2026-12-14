import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

// Only the visitor's cookie choice is stored in the browser — never personal or quiz data.
const STORAGE_KEY = "naesten-cookie-consent";

export type Consent = { analytics: boolean };

type ConsentContextValue = {
  /** null until the visitor has made a choice. */
  consent: Consent | null;
  ready: boolean;
  panelOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;
  save: (consent: Consent) => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

let currentConsent: Consent | null = null;
export const hasAnalyticsConsent = () => currentConsent?.analytics === true;

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && "analytics" in parsed) {
          const value = { analytics: parsed.analytics === true };
          currentConsent = value;
          setConsent(value);
        }
      }
    } catch {
      // Storage unavailable: treat as no choice made.
    }
    setReady(true);
  }, []);

  const save = useCallback((value: Consent) => {
    currentConsent = value;
    setConsent(value);
    setPanelOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // Ignore: the choice still holds for this visit.
    }
  }, []);

  const value = useMemo(
    () => ({
      consent,
      ready,
      panelOpen,
      openPanel: () => setPanelOpen(true),
      closePanel: () => setPanelOpen(false),
      save,
    }),
    [consent, ready, panelOpen, save],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside ConsentProvider");
  return ctx;
}
