const ALLOWED_ORIGIN = "https://asyrafreeza.hellogomogie.com";
const DESTINATION = "asyrafreeza@hellogomogie.com";

function response(data, status, origin = ALLOWED_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    // Handle browser CORS preflight before validating the actual request.
    if (request.method === "OPTIONS") {
      if (origin !== ALLOWED_ORIGIN) {
        return new Response(null, { status: 403, headers: { "Vary": "Origin" } });
      }
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin"
        }
      });
    }

    // Public health check for verifying DNS and Worker reachability.
    if (request.method === "GET" && !origin) {
      return new Response(JSON.stringify({ ok: true, service: "asyrafreeza-contact" }), {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    if (origin !== ALLOWED_ORIGIN) return response({ ok: false, error: "Origin not allowed." }, 403);
    if (request.method !== "POST") return response({ ok: false, error: "Method not allowed." }, 405);

    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.includes("application/json")) return response({ ok: false, error: "Invalid content type." }, 415);

    let body;
    try {
      const raw = await request.text();
      if (raw.length > 12000) return response({ ok: false, error: "Message too large." }, 413);
      body = JSON.parse(raw);
    } catch {
      return response({ ok: false, error: "Invalid request." }, 400);
    }

    // Honeypot field: silently accept automated submissions without sending mail.
    if (typeof body.company_website === "string" && body.company_website.trim()) {
      return response({ ok: true }, 200);
    }

    const name = String(body.name || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 254);
    const message = String(body.message || "").trim().slice(0, 6000);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !message) {
      return response({ ok: false, error: "Please provide a valid name, email and message." }, 400);
    }
    if (!env.RESEND_API_KEY || !env.FROM_EMAIL) {
      return response({ ok: false, error: "Contact service is not configured yet." }, 503);
    }

    const mail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [DESTINATION],
        reply_to: email,
        subject: `Website enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      })
    });

    if (!mail.ok) {
      return response({ ok: false, error: "Unable to send your message right now. Please try again later." }, 502);
    }
    return response({ ok: true, message: "Your enquiry has been sent." }, 200);
  }
};
