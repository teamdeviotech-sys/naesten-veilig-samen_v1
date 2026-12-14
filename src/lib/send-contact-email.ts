import { siteConfig } from "@/config/site";

export type ContactFields = {
  naam: string;
  email: string;
  onderwerp: string;
  bericht: string;
};

/** Delivers a contact form message via Resend or a JSON webhook (CONTACT_FORM_FORWARD_URL). */
export async function sendContactEmail(fields: ContactFields): Promise<{ ok: true } | { ok: false; status: number }> {
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const from = process.env.CONTACT_FROM_EMAIL ?? "Naesten <contact@naesten.nl>";
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [siteConfig.contact.email],
        reply_to: fields.email,
        subject: `[Naesten contact] ${fields.onderwerp}`,
        text: `Van: ${fields.naam} (${fields.email})\n\n${fields.bericht}`,
      }),
    });
    if (!response.ok) {
      console.error(`Resend failed: ${response.status}`);
      return { ok: false, status: 502 };
    }
    return { ok: true };
  }

  const forwardUrl = process.env.CONTACT_FORM_FORWARD_URL;
  if (!forwardUrl) {
    console.error(
      "Set RESEND_API_KEY or CONTACT_FORM_FORWARD_URL in hosting secrets to deliver contact messages.",
    );
    return { ok: false, status: 503 };
  }

  const response = await fetch(forwardUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...fields,
      _replyto: fields.email,
      _subject: `[Naesten contact] ${fields.onderwerp}`,
      to: siteConfig.contact.email,
    }),
  });

  if (!response.ok) {
    console.error(`Contact forward failed: ${response.status}`);
    return { ok: false, status: 502 };
  }

  return { ok: true };
}