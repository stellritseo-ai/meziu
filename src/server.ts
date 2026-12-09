import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import nodemailer from "nodemailer";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

// Country allowlist: only United States (US) and Nepal (NP) are permitted in production.
const ALLOWED_COUNTRIES = new Set(["US", "NP"]);

function getRequestCountry(request: Request): string | null {
  const raw =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    request.headers.get("x-country-code");
  if (!raw) return null;
  const normalized = raw.trim().toUpperCase();
  if (!normalized || normalized === "XX" || normalized === "T1" || normalized === "UNKNOWN") {
    return normalized || null;
  }
  return normalized;
}

function renderGeoBlockedPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Access Restricted | MEZIU CONSTRUCTION LLC</title>
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0f172a; color: #f8fafc; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .card { max-width: 520px; width: 100%; background: #1e293b; border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 32px; text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,0.4); }
    .badge { display: inline-block; background: rgba(229,110,26,0.18); color: #fb923c; border: 1px solid rgba(229,110,26,0.4); border-radius: 999px; padding: 6px 14px; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 16px; }
    h1 { margin: 0 0 12px; font-size: 24px; color: #ffffff; }
    p { margin: 0; font-size: 15px; line-height: 1.6; color: #cbd5e1; }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">Region Restricted</div>
    <h1>Access Not Available in Your Region</h1>
    <p>MEZIU CONSTRUCTION LLC serves residential and commercial clients in New Jersey, USA. Access to this website is restricted to authorized regions only.</p>
  </main>
</body>
</html>`;
}

function checkGeoAccess(request: Request): Response | null {
  const country = getRequestCountry(request);
  // Allow local development / environments where no edge geo header is injected
  if (!country) return null;
  if (ALLOWED_COUNTRIES.has(country)) return null;

  const url = new URL(request.url);
  if (url.pathname.startsWith("/api/")) {
    return new Response(
      JSON.stringify({ error: "Access restricted to authorized regions." }),
      {
        status: 403,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return new Response(renderGeoBlockedPage(), {
    status: 403,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry
    );
  }
  return serverEntryPromise;
}

// Handler for /api/send-email endpoint
async function handleApiSendEmail(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const data = (await request.json()) as {
      subject?: string;
      fromName?: string;
      replyTo?: string;
      fields?: Record<string, string>;
    };

    const host = process.env["ZOHO_SMTP_HOST"] || "smtppro.zoho.com";
    const port = Number(process.env["ZOHO_SMTP_PORT"] || 465);
    const user = process.env["ZOHO_SMTP_USER"] || "eva@stellrit.com";
    const pass = process.env["ZOHO_SMTP_PASS"] || "VdL71m6nRrV7";
    const recipient = process.env["ZOHO_RECIPIENT_EMAIL"] || user || "eva@stellrit.com";

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const safeSubject = escapeHtml(data.subject || "New Website Submission");
    const tableRows = Object.entries(data.fields || {})
      .map(
        ([key, value]) => `
        <tr>
          <td style="padding: 10px 14px; border: 1px solid #e2e8f0; font-weight: bold; color: #1e293b; background: #f8fafc; width: 35%; text-transform: capitalize;">
            ${escapeHtml(key.replace(/([A-Z])/g, " $1").trim())}
          </td>
          <td style="padding: 10px 14px; border: 1px solid #e2e8f0; color: #334155;">
            ${escapeHtml(String(value || "")).replace(/\n/g, "<br/>")}
          </td>
        </tr>
      `
      )
      .join("");

    const html = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
        <div style="background: linear-gradient(135deg, #1e293b, #0f172a); padding: 24px; color: #ffffff; text-align: center;">
          <h2 style="margin: 0; font-size: 20px; font-weight: 800; letter-spacing: 0.5px; color: #f97316;">MEZIU CONSTRUCTION LLC</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #94a3b8;">${safeSubject}</p>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
        <div style="background: #f8fafc; padding: 14px 24px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11px; color: #64748b;">
          Submitted via MEZIU Construction Website · Instant Notification
        </div>
      </div>
    `;

    const text = Object.entries(data.fields || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    const fromDisplayName = (data.fromName || "MEZIU Construction Website").replace(/[\r\n"]/g, "");

    let info;
    try {
      info = await transporter.sendMail({
        from: `"${fromDisplayName}" <${user}>`,
        to: recipient,
        replyTo: data.replyTo || user,
        subject: data.subject || "New Website Submission - MEZIU Construction",
        text,
        html,
      });
    } catch (primaryErr) {
      console.error("Primary SMTP failed, trying fallback to smtp.zoho.com:", primaryErr);
      const fallbackTransporter = nodemailer.createTransport({
        host: "smtp.zoho.com",
        port,
        secure: port === 465,
        auth: { user, pass },
      });
      info = await fallbackTransporter.sendMail({
        from: `"${fromDisplayName}" <${user}>`,
        to: recipient,
        replyTo: data.replyTo || user,
        subject: data.subject || "New Website Submission - MEZIU Construction",
        text,
        html,
      });
    }

    return new Response(JSON.stringify({ success: true, messageId: info?.messageId }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API send email error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Failed to send email" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // Enforce geographic restriction: allow United States (US) and Nepal (NP) only
    const geoBlockResponse = checkGeoAccess(request);
    if (geoBlockResponse) {
      return geoBlockResponse;
    }

    const url = new URL(request.url);

    // Direct API Route for Zoho Email Sending
    if (url.pathname === "/api/send-email") {
      return await handleApiSendEmail(request);
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
