import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MIN_ELAPSED_MS = 2500;
const MAX_ELAPSED_MS = 1000 * 60 * 60 * 24; // Ignore absurd timings.

// Naive per-instance rate limit. Replace with a shared store (e.g. Redis) in production.
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_HITS;
}

function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return fail(429, "Too many attempts. Please try again later.");

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "Invalid submission.");
  }

  // Honeypot: silently accept so bots get no signal.
  if (String(form.get("website") ?? "").trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const elapsed = Number(form.get("elapsed"));
  if (!Number.isFinite(elapsed) || elapsed < MIN_ELAPSED_MS || elapsed > MAX_ELAPSED_MS) {
    return fail(400, "Please take a moment to review your message and try again.");
  }

  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  if (name.length < 2 || name.length > 120) return fail(422, "Please check your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return fail(422, "Please check your email address.");
  }
  if (message.length < 20 || message.length > 5000) return fail(422, "Please check your message length.");
  if (form.get("consent") !== "on") return fail(422, "Consent is required.");

  // PLACEHOLDER delivery: no email provider or CRM is configured yet.
  // Wire this to Resend, Postmark, SES or a CRM webhook, and read the key from env.
  // Until then the submission is validated and acknowledged but not stored.
  if (process.env.CONTACT_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, company: form.get("company") ?? "", message }),
      });
      if (!res.ok) return fail(502, "Delivery failed.");
    } catch {
      return fail(502, "Delivery failed.");
    }
  }

  return NextResponse.json({ ok: true });
}
