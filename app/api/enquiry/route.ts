import { validateEnquiry } from "@/lib/enquiry";

/**
 * Receives contact-form enquiries.
 *
 * Delivery: set ENQUIRY_WEBHOOK_URL to any endpoint that accepts a JSON POST
 * (for example a Zapier/Make webhook, a Slack incoming webhook, or a small
 * email-sending function). Without it, enquiries are logged in development and
 * rejected with a clear message in production, so a visitor is never told their
 * message was sent when it was not.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const { data, errors } = validateEnquiry(body);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, message: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const payload = { ...data, source: "sparkwize.co.uk contact form", receivedAt: new Date().toISOString() };

  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] ENQUIRY_WEBHOOK_URL not set; enquiry received in development:", payload);
      return Response.json({ ok: true });
    }
    console.error("[enquiry] ENQUIRY_WEBHOOK_URL is not configured; enquiry could not be delivered.");
    return Response.json(
      { ok: false, message: "Our online form is temporarily unavailable. Please call or WhatsApp us instead." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return Response.json(
      { ok: false, message: "We couldn't send your enquiry just now. Please call or WhatsApp us instead." },
      { status: 502 },
    );
  }
}
