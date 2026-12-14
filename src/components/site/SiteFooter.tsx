import { Link } from "@tanstack/react-router";

import { LoginLink } from "@/components/site/Actions";
import { Logo } from "@/components/site/Logo";
import { siteConfig } from "@/config/site";
import { useConsent } from "@/lib/consent";

const linkClass =
  "inline-flex min-h-11 items-center py-1 leading-snug text-ivory/85 underline-offset-4 transition-colors hover:text-gold hover:underline";
// Three starting points from the knowledge base; kept as a short list so the footer does not load every article.
const footerArticles = [
  { slug: "wat-is-een-digitale-nalatenschap", label: "Wat is een digitale nalatenschap?" },
  { slug: "welke-documenten-moet-je-bewaren", label: "Welke documenten bewaar je?" },
  { slug: "checklist-persoonlijke-administratie", label: "Checklist persoonlijke administratie" },
];
const headingClass = "eyebrow text-gold";
const listClass = "mt-4 text-[0.95rem]";

export function SiteFooter() {
  const { openPanel } = useConsent();
  const { email, phone, whatsapp } = siteConfig.contact;
  return (
    <footer className="overflow-hidden border-t border-ivory/10 bg-forest text-ivory">
      <div className="container-site pt-20 lg:pt-28">
        <div className="grid gap-10 border-b border-ivory/15 pb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pb-20">
          <div>
            <Logo className="h-9 w-auto text-ivory" />
            <p className="statement mt-8 text-ivory">
              Zaken geregeld, <span className="italic text-gold">ruimte voor herinnering.</span>
            </p>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-sm text-lg text-ivory/80">
              Een beetje aandacht nu geeft de mensen om wie je geeft later overzicht.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-3 lg:grid-cols-[1fr_1fr_1.25fr_1.5fr_1.1fr] lg:py-16">
          <nav aria-label="Product">
            <h2 className={headingClass}>Product</h2>
            <ul className={listClass}>
              <li><Link to="/hoe-het-werkt" className={linkClass}>Hoe het werkt</Link></li>
              <li><Link to="/mogelijkheden" className={linkClass}>Mogelijkheden</Link></li>
              <li><Link to="/vertrouwenspersonen" className={linkClass}>Vertrouwenspersonen</Link></li>
              <li><Link to="/veiligheid" className={linkClass}>Veiligheid</Link></li>
              <li><Link to="/prijzen" className={linkClass}>Prijzen</Link></li>
              <li><LoginLink location="footer" className={linkClass} /></li>
            </ul>
          </nav>
          <nav aria-label="Over Naesten">
            <h2 className={headingClass}>Over Naesten</h2>
            <ul className={listClass}>
              <li><Link to="/over-ons" className={linkClass}>Over Naesten</Link></li>
              <li><Link to="/over-ons" hash="ons-verhaal" className={linkClass}>Ons verhaal</Link></li>
              <li><Link to="/contact" className={linkClass}>Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Ondersteuning">
            <h2 className={headingClass}>Ondersteuning</h2>
            <ul className={listClass}>
              <li><Link to="/faq" className={linkClass}>Veelgestelde vragen</Link></li>
              <li><Link to="/uitleg" className={linkClass}>Uitlegvideo's</Link></li>
              <li><a href={`mailto:${email}`} className={linkClass}>{email}</a></li>
              {phone ? <li><a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className={linkClass}>{phone}</a></li> : null}
              {whatsapp ? (
                <li><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} className={linkClass}>WhatsApp</a></li>
              ) : null}
            </ul>
          </nav>
          <nav aria-label="Kennis en inspiratie">
            <h2 className={headingClass}>Kennis &amp; inspiratie</h2>
            <ul className={listClass}>
              {footerArticles.map((a) => (
                <li key={a.slug}>
                  <Link to="/kennisbank/$slug" params={{ slug: a.slug }} className={linkClass}>
                    {a.label}
                  </Link>
                </li>
              ))}
              <li><Link to="/kennisbank" className={linkClass}>Alle artikelen</Link></li>
            </ul>
          </nav>
          <nav aria-label="Juridische informatie">
            <h2 className={headingClass}>Juridische informatie</h2>
            <ul className={listClass}>
              <li><Link to="/privacyverklaring" className={linkClass}>Privacyverklaring</Link></li>
              <li><Link to="/cookieverklaring" className={linkClass}>Cookieverklaring</Link></li>
              <li><Link to="/algemene-voorwaarden" className={linkClass}>Algemene voorwaarden</Link></li>
              <li>
                <button type="button" onClick={openPanel} className={`${linkClass} cursor-pointer text-left`}>
                  Cookievoorkeuren
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-ivory/15 py-6 text-sm text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Naesten</p>
          <p>Naesten vervangt geen testament of volmacht.</p>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the bottom edge of the page. */}
      <div aria-hidden="true" className="container-site">
        <Logo className="-mb-[3.2%] block h-auto w-full text-ivory/[0.09]" />
      </div>
    </footer>
  );
}
