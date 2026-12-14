import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { track } from "@/lib/analytics";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact digitale kluis | Naesten",
      description:
        "Heb je een vraag over Naesten of je digitale kluis? Mail, bel of stuur een WhatsApp-bericht. We helpen je graag verder.",
      path: "/contact",
      crumbs: [{ label: "Contact", path: "/contact" }],
    }),
  component: Page,
});

const field = "h-13 rounded-lg border-forest/20 bg-card px-4 text-base md:text-base";
const label = "text-base font-semibold text-forest";

type Status = "idle" | "sending" | "sent" | "failed" | "opened";

function Page() {
  const [status, setStatus] = useState<Status>("idle");
  const { email, phone, whatsapp, formEndpoint } = siteConfig.contact;
  // With a form backend configured (siteConfig.contact.formEndpoint) the message is posted there.
  // Without one, the form honestly prepares an e-mail in the visitor's own mail app.
  const hasBackend = formEndpoint !== "";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const naam = String(data.get("naam") ?? "").trim().slice(0, 100);
    const afzender = String(data.get("email") ?? "").trim().slice(0, 255);
    const onderwerp = String(data.get("onderwerp") ?? "").trim().slice(0, 150);
    const bericht = String(data.get("bericht") ?? "").trim().slice(0, 2000);
    track("contact_submit");

    if (!hasBackend) {
      const body = `${bericht}\n\nMet vriendelijke groet,\n${naam}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(onderwerp)}&body=${encodeURIComponent(body)}`;
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ naam, email: afzender, onderwerp, bericht }),
      });
      const contentType = response.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        throw new Error("Contact API returned non-JSON");
      }
      const payload = (await response.json()) as { ok?: boolean };
      if (!response.ok || payload.ok !== true) {
        if (response.status === 503) {
          const body = `${bericht}\n\nMet vriendelijke groet,\n${naam}`;
          window.location.href = `mailto:${email}?subject=${encodeURIComponent(onderwerp)}&body=${encodeURIComponent(body)}`;
          setStatus("opened");
          return;
        }
        throw new Error(`Contact form returned ${response.status}`);
      }
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  const message: Record<Status, string> = {
    idle: "",
    sending: "Je bericht wordt verstuurd…",
    sent: "Dank je wel, je bericht is verstuurd. We nemen zo snel mogelijk contact met je op.",
    failed: `Het versturen is niet gelukt. Probeer het opnieuw of mail naar ${email}.`,
    opened: `Je e-mailprogramma wordt geopend. Je bericht is pas verstuurd nadat je daar op verzenden klikt. Gebeurt er niets? Mail dan naar ${email}.`,
  };

  const channels = [
    { label: "E-mail", value: email, href: `mailto:${email}` },
    ...(phone ? [{ label: "Telefoon", value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` }] : []),
    ...(whatsapp ? [{ label: "WhatsApp", value: whatsapp, href: `https://wa.me/${whatsapp.replace(/\D/g, "")}` }] : []),
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title={
          <>
            We helpen je <span className="serif-accent text-gold-deep">graag</span> verder.
          </>
        }
        intro="Heb je een vraag over Naesten, je kluis of je abonnement? Mail, bel of stuur ons een bericht."
      />
      <section className="pb-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <form onSubmit={onSubmit} className="border-t border-forest/20 pt-8">
              <h2 className="text-2xl font-semibold text-forest">Stuur een bericht</h2>
              <p className="mt-2 max-w-xl text-muted-foreground">
                {hasBackend
                  ? "Zet in je bericht geen wachtwoorden of andere gevoelige gegevens."
                  : "Dit formulier opent je eigen e-mailprogramma met je bericht alvast ingevuld. Zet er geen wachtwoorden of andere gevoelige gegevens in."}
              </p>
              <div className="mt-8 grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="naam" className={label}>Je naam</Label>
                  <Input id="naam" name="naam" required maxLength={100} autoComplete="name" className={field} />
                </div>
                {hasBackend ? (
                  <div className="grid gap-2">
                    <Label htmlFor="email" className={label}>Je e-mailadres</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} autoComplete="email" className={field} />
                  </div>
                ) : null}
                <div className="grid gap-2">
                  <Label htmlFor="onderwerp" className={label}>Onderwerp</Label>
                  <Input id="onderwerp" name="onderwerp" required maxLength={150} className={field} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="bericht" className={label}>Je bericht</Label>
                  <Textarea
                    id="bericht"
                    name="bericht"
                    required
                    maxLength={2000}
                    rows={6}
                    className="rounded-lg border-forest/20 bg-card px-4 py-3 text-base md:text-base"
                  />
                </div>
              </div>
              <Button type="submit" variant="hero" size="xl" className="mt-8" disabled={status === "sending"}>
                {hasBackend ? <Send aria-hidden="true" /> : <Mail aria-hidden="true" />}
                {hasBackend ? "Verstuur bericht" : "Open in mijn e-mail"}
              </Button>
              <p role="status" className="mt-5 min-h-6 text-[0.95rem] text-forest">
                {message[status]}
              </p>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="eyebrow text-gold-deep">Rechtstreeks</h2>
            <ul className="mt-4 border-t border-forest/20">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-forest/20">
                  <a href={c.href} className="group flex min-h-20 items-center justify-between gap-4 py-4">
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">{c.label}</span>
                      <span className="block break-words font-serif text-[1.7rem] leading-tight text-forest sm:text-3xl">{c.value}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-forest transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
            <h2 className="mt-12 text-xl font-semibold text-forest">Misschien staat je antwoord hier al</h2>
            <ul className="mt-4 space-y-1 font-semibold text-forest">
              <li><Link to="/faq" className="inline-flex min-h-11 items-center underline underline-offset-4">Veelgestelde vragen</Link></li>
              <li><Link to="/uitleg" className="inline-flex min-h-11 items-center underline underline-offset-4">Uitlegvideo's</Link></li>
              <li><Link to="/hoe-het-werkt" className="inline-flex min-h-11 items-center underline underline-offset-4">Hoe het werkt</Link></li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
