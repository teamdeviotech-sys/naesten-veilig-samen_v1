import { createFileRoute } from "@tanstack/react-router";

import { sendContactEmail } from "@/lib/send-contact-email";

type ContactPayload = {
  naam?: string;
  email?: string;
  onderwerp?: string;
  bericht?: string;
};

function parseBody(payload: ContactPayload) {
  const naam = String(payload.naam ?? "").trim().slice(0, 100);
  const email = String(payload.email ?? "").trim().slice(0, 255);
  const onderwerp = String(payload.onderwerp ?? "").trim().slice(0, 150);
  const bericht = String(payload.bericht ?? "").trim().slice(0, 2000);
  if (!naam || !email || !onderwerp || !bericht) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return { naam, email, onderwerp, bericht };
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      GET: () => Response.json({ error: "method_not_allowed" }, { status: 405 }),
      OPTIONS: () =>
        new Response(null, {
          status: 204,
          headers: { Allow: "POST", "Access-Control-Allow-Methods": "POST" },
        }),
      POST: async ({ request }) => {
        let payload: ContactPayload;
        try {
          payload = (await request.json()) as ContactPayload;
        } catch {
          return Response.json({ error: "invalid_json" }, { status: 400 });
        }

        const fields = parseBody(payload);
        if (!fields) {
          return Response.json({ error: "invalid_fields" }, { status: 400 });
        }

        const result = await sendContactEmail(fields);
        if (!result.ok) {
          return Response.json({ error: "delivery_failed" }, { status: result.status });
        }

        return Response.json({ ok: true });
      },
    },
  },
});