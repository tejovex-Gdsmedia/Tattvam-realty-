import { NextResponse } from "next/server";
import crypto from "crypto";
import { validateEnquiry, type EnquiryInput } from "@/lib/validators";

// The sheet from https://docs.google.com/spreadsheets/d/15ymhRVqpf4SnDxCwNtv-_1M887C_a3JZIuLdrDKqCLI/edit?gid=0
const SHEET_ID = "15ymhRVqpf4SnDxCwNtv-_1M887C_a3JZIuLdrDKqCLI";

function base64url(input: Buffer | string) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/** Exchanges the service account's signed JWT for a short-lived access
 * token (OAuth2 "service account" / "JWT bearer" flow) — no `googleapis`
 * dependency needed, just `crypto` (RS256 signing) and `fetch`. */
async function getGoogleAccessToken(clientEmail: string, privateKey: string): Promise<string> {
  const header = { alg: "RS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };

  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claims))}`;
  const signature = crypto.sign("RSA-SHA256", Buffer.from(unsigned), privateKey);
  const jwt = `${unsigned}.${base64url(signature)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!res.ok) {
    throw new Error(`Google token request failed: ${res.status} ${await res.text()}`);
  }
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

export async function POST(request: Request) {
  let body: Partial<EnquiryInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot — a real browser never fills this hidden field. Silently
  // report success to the bot so it doesn't learn to look elsewhere.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  const errors = validateEnquiry(body);
  if (errors.length) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 422 });
  }

  const timestamp = new Date().toISOString();
  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const tabName = process.env.GOOGLE_SHEETS_TAB_NAME || "Sheet1";

  if (clientEmail && privateKey) {
    try {
      const accessToken = await getGoogleAccessToken(clientEmail, privateKey);
      const range = `${tabName}!A:E`;
      const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED`;

      const sheetRes = await fetch(appendUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ values: [[timestamp, name, phone, email, message]] }),
      });

      if (!sheetRes.ok) {
        console.error("Google Sheets append failed:", sheetRes.status, await sheetRes.text());
        return NextResponse.json({ error: "Could not deliver enquiry." }, { status: 502 });
      }
    } catch (err) {
      console.error("Google Sheets append error:", err);
      return NextResponse.json({ error: "Could not deliver enquiry." }, { status: 502 });
    }
  } else {
    // TODO: set GOOGLE_SHEETS_CLIENT_EMAIL / GOOGLE_SHEETS_PRIVATE_KEY in
    // .env.local (see .env.local.example) — until then, enquiries are only
    // logged here and are NOT written to the Google Sheet.
    console.log("New enquiry (GOOGLE_SHEETS_* env vars not set):", { timestamp, name, phone, email, message });
  }

  // Preserve the existing webhook-forward behaviour (n8n/Pabbly), if configured.
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email: email || null, service: body.service || null, message: message || null, receivedAt: timestamp }),
      });
      if (!webhookRes.ok) {
        console.error("Enquiry webhook responded with", webhookRes.status);
      }
    } catch (err) {
      console.error("Enquiry webhook request failed:", err);
    }
  }

  return NextResponse.json({ ok: true });
}
