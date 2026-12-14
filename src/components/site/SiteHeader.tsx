import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { LoginLink, RegisterButton } from "@/components/site/Actions";
import { Logo } from "@/components/site/Logo";
import { mainNav } from "@/components/site/nav";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduce = useReducedMotion();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        open
          ? "border-transparent bg-background"
          : scrolled
            ? "border-forest/10 bg-background/85 backdrop-blur-md"
            : "border-transparent bg-background",
      )}
    >
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Naar de inhoud
      </a>
      <div
        className={cn(
          "container-site flex items-center justify-between gap-4 transition-[height] duration-300",
          scrolled ? "h-16" : "h-[5.25rem]",
        )}
      >
        <Link to="/" aria-label="Naesten, naar de homepage" className="shrink-0 text-forest">
          <Logo className={cn("w-auto transition-[height] duration-300", scrolled ? "h-6" : "h-7")} />
        </Link>

        <nav aria-label="Hoofdnavigatie" className="hidden min-[1060px]:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="relative whitespace-nowrap py-2 text-[0.9rem] font-medium text-forest/90 xl:text-[0.94rem] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold-deep after:transition-transform after:duration-300 hover:text-forest hover:after:scale-x-100"
                  activeProps={{ className: "text-forest after:scale-x-100", "aria-current": "page" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LoginLink
            location="header"
            className="hidden whitespace-nowrap rounded-full px-3 py-2.5 text-[0.95rem] font-semibold text-forest underline-offset-4 hover:underline sm:inline-flex"
          />
          <RegisterButton location="header" size="md" arrow={false} className="hidden sm:inline-flex" />
          <button
            type="button"
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-sage min-[1060px]:hidden"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobiel-menu"
            key="mobiel-menu"
            initial={reduce ? false : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-forest text-ivory min-[1060px]:hidden"
          >
            <nav aria-label="Mobiele navigatie" className="container-site flex min-h-full flex-col pb-8 pt-6">
              <ul>
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.to}
                    className="border-b border-ivory/15"
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={item.to}
                      className="flex min-h-16 items-baseline gap-4 py-3 font-serif text-[2.1rem] leading-none text-ivory"
                      activeProps={{ className: "italic text-gold", "aria-current": "page" }}
                    >
                      <span aria-hidden="true" className="w-6 font-sans text-xs font-semibold tabular-nums text-ivory/50">
                        0{i + 1}
                      </span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-ivory/75">
                <li><Link to="/vertrouwenspersonen" className="inline-flex min-h-11 items-center">Vertrouwenspersonen</Link></li>
                <li><Link to="/kennisbank" className="inline-flex min-h-11 items-center">Kennis &amp; inspiratie</Link></li>
                <li><Link to="/faq" className="inline-flex min-h-11 items-center">Veelgestelde vragen</Link></li>
                <li><Link to="/contact" className="inline-flex min-h-11 items-center">Contact</Link></li>
              </ul>
              <div className="mt-auto grid gap-3 pt-8">
                <RegisterButton location="mobile-menu" variant="gold" className="w-full" />
                <LoginLink
                  location="mobile-menu"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-ivory/35 font-semibold text-ivory"
                />
                <p className="pt-2 text-center font-serif text-lg italic text-ivory/70">{siteConfig.tagline}</p>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
