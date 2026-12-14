import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useConsent } from "@/lib/consent";

/** Cookie banner and preferences. Nothing non-essential runs before the visitor agrees. */
export function CookieConsent() {
  const { consent, ready, panelOpen, closePanel, save } = useConsent();
  const [analytics, setAnalytics] = useState(false);
  const [details, setDetails] = useState(false);

  useEffect(() => {
    if (panelOpen) {
      setAnalytics(consent?.analytics ?? false);
      setDetails(true);
    }
  }, [panelOpen, consent]);

  const visible = ready && (consent === null || panelOpen);
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-titel"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-xl border border-border bg-card p-5 shadow-lift sm:inset-x-6 sm:bottom-6 sm:p-7"
    >
      <h2 id="cookie-titel" className="text-xl font-bold text-forest">
        Jij bepaalt, ook over cookies
      </h2>
      <p className="mt-2 text-[0.95rem] text-muted-foreground">
        We gebruiken alleen cookies die nodig zijn om de website te laten werken. Met jouw
        toestemming meten we daarnaast anoniem hoe de website wordt gebruikt. Lees meer in onze{" "}
        <Link to="/cookieverklaring" className="font-medium text-forest underline underline-offset-4">
          cookieverklaring
        </Link>
        .
      </p>

      {details ? (
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-4 rounded-lg bg-muted px-4 py-3">
            <div>
              <p className="font-semibold text-forest">Noodzakelijk</p>
              <p className="text-sm text-muted-foreground">Altijd actief. Onthoudt onder meer deze keuze.</p>
            </div>
            <Switch checked disabled aria-label="Noodzakelijke cookies, altijd actief" />
          </div>
          <div className="flex items-center justify-between gap-4 rounded-lg bg-muted px-4 py-3">
            <div>
              <p id="cookie-statistiek" className="font-semibold text-forest">Statistieken</p>
              <p className="text-sm text-muted-foreground">
                Anonieme metingen om de website te verbeteren. Nooit je antwoorden of gegevens.
              </p>
            </div>
            <Switch
              checked={analytics}
              onCheckedChange={setAnalytics}
              aria-labelledby="cookie-statistiek"
            />
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {details ? (
          <Button variant="hero" size="md" onClick={() => save({ analytics })}>
            Keuze opslaan
          </Button>
        ) : (
          <>
            <Button variant="hero" size="md" onClick={() => save({ analytics: true })}>
              Alles accepteren
            </Button>
            <Button variant="soft" size="md" onClick={() => save({ analytics: false })}>
              Alleen noodzakelijk
            </Button>
            <Button variant="ghost" size="md" className="rounded-full" onClick={() => setDetails(true)}>
              Voorkeuren instellen
            </Button>
          </>
        )}
        {panelOpen && consent !== null ? (
          <Button variant="ghost" size="md" className="rounded-full" onClick={closePanel}>
            Sluiten
          </Button>
        ) : null}
      </div>
    </div>
  );
}
