// Vercel serverless function. Returns email and phone only after Cloudflare
// confirms the Turnstile token. Secrets come from environment variables,
// never from the repo: TURNSTILE_SECRET_KEY, CONTACT_EMAIL, CONTACT_PHONE.
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function send(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");
  res.status(status).send(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "method_not_allowed" });
  }

  // Only our own pages may call this.
  const origin = req.headers.origin;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (origin && new URL(origin).host !== host) return send(res, 403, { error: "forbidden" });

  const { TURNSTILE_SECRET_KEY, CONTACT_EMAIL, CONTACT_PHONE } = process.env;
  if (!TURNSTILE_SECRET_KEY || !CONTACT_EMAIL || !CONTACT_PHONE) {
    return send(res, 500, { error: "not_configured" });
  }

  const token = typeof req.body?.token === "string" ? req.body.token : "";
  if (!token || token.length > 2048) return send(res, 400, { error: "missing_token" });

  try {
    const form = new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token });
    const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
    if (ip) form.set("remoteip", ip);
    const verdict = await (await fetch(VERIFY_URL, { method: "POST", body: form })).json();
    if (!verdict.success) return send(res, 403, { error: "verification_failed" });
  } catch {
    return send(res, 502, { error: "verify_unreachable" });
  }

  const phone = CONTACT_PHONE.replace(/\s+/g, "");
  return send(res, 200, { email: CONTACT_EMAIL, phone: CONTACT_PHONE, phoneHref: `tel:${phone}` });
}
