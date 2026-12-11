import { NextResponse, type NextRequest } from "next/server";
import { deliverToInbox, MailDeliveryError } from "@/lib/workspace-mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LANGS = new Set(["es", "en", "pt"]);
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const LIMITS = { name: 120, email: 200, site: 300, message: 5000 };

/* In-memory rate limit: the site runs as a single Node process behind Apache. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // bound memory if flooded
  return recent.length > MAX_PER_WINDOW;
}

/**
 * Apache (mod_proxy) appends the address it saw to X-Forwarded-For, so the LAST
 * entry is the real client. Earlier entries are whatever the visitor sent and can
 * be forged to dodge the rate limit.
 */
function clientIp(req: NextRequest): string {
  const chain = req.headers.get("x-forwarded-for")?.split(",") ?? [];
  return chain.at(-1)?.trim() || "unknown";
}

function field(body: Record<string, unknown>, key: keyof typeof LIMITS): string {
  const value = body[key];
  return typeof value === "string" ? value.trim().slice(0, LIMITS[key]) : "";
}

const MAX_BODY_BYTES = 20_000;
const ALLOWED_ORIGINS = new Set(["https://www.topnetworks.co", "https://topnetworks.co"]);

export async function POST(req: NextRequest): Promise<NextResponse> {
  // Browsers always send Origin on cross-site POSTs; only the site itself may post.
  const origin = req.headers.get("origin");
  if (origin && !ALLOWED_ORIGINS.has(origin) && process.env.NODE_ENV === "production") {
    return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  }

  const raw = await req.text();
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success to bots.
  if (typeof body.company_url === "string" && body.company_url.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = field(body, "name");
  const email = field(body, "email");
  const site = field(body, "site");
  const message = field(body, "message");
  const lang = typeof body.lang === "string" && LANGS.has(body.lang) ? body.lang : "es";

  if (name.length < 2 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, error: "consent_required" }, { status: 400 });
  }

  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const consentAt = new Date().toISOString();
  const text = [
    "Nuevo mensaje desde el formulario de www.topnetworks.co",
    "",
    `Nombre: ${name}`,
    `Correo: ${email}`,
    `Sitio, app o serie: ${site || "—"}`,
    `Idioma de la página: ${lang}`,
    "",
    "Mensaje:",
    message || "—",
    "",
    "—",
    `Consentimiento: aceptó los Términos y condiciones y la Política de privacidad y tratamiento de datos personales (${consentAt}).`,
    `IP: ${ip}`,
  ].join("\n");

  try {
    await deliverToInbox({
      subject: `Piloto · ${name}${site ? ` · ${site}` : ""}`,
      text,
      replyTo: email,
      replyToName: name,
    });
    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    const step = error instanceof MailDeliveryError ? error.step : "unknown";
    console.error(`[contact] delivery failed at step=${step}:`, error);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
