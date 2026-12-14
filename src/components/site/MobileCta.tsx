import { useEffect, useState } from "react";

import { RegisterButton } from "@/components/site/Actions";
import { formatEuro, siteConfig } from "@/config/site";
import { useConsent } from "@/lib/consent";
import { cn } from "@/lib/utils";

/**
 * Compact registration bar for phones. It appears once the visitor has scrolled past the first
 * screen, and steps aside for the cookie banner and near the end of the page (closing CTA, footer).
 */
export function MobileCta() {
  const { consent, ready, panelOpen } = useConsent();
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 900;
      setPast(y > 760 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = past && ready && consent !== null && !panelOpen;

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 max-w-full border-t border-ivory/15 bg-forest/95 px-4 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-2.5 text-ivory backdrop-blur-sm transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="min-w-0 text-sm leading-tight text-ivory/80">
          <span className="block font-semibold text-ivory">{formatEuro(siteConfig.pricing.yearly)} per jaar</span>
          Jouw digitale kluis
        </p>
        <RegisterButton location="mobile-bar" variant="gold" size="md" className="max-w-full shrink" />
      </div>
    </div>
  );
}
