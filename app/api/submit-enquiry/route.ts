import { NextResponse } from "next/server";
import { validateEnquiry, type EnquiryInput } from "@/lib/validators";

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
  const service = body.service?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  const scriptUrl = process.env.GOOGLE_SHEETS_SCRIPT_URL;

  if (scriptUrl) {
    try {
      const sheetRes = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ name, phone, email, service, message }),
      });

      if (!sheetRes.ok) {
        console.error("Google Sheets script responded with", sheetRes.status, await sheetRes.text());
        return NextResponse.json({ error: "Could not deliver enquiry." }, { status: 502 });
      }
    } catch (err) {
      console.error("Google Sheets script request failed:", err);
      return NextResponse.json({ error: "Could not deliver enquiry." }, { status: 502 });
    }
  } else {
    // TODO: set GOOGLE_SHEETS_SCRIPT_URL in .env.local (see
    // .env.local.example) — until then, enquiries are only logged here
    // and are NOT written to the Google Sheet.
    console.log("New enquiry (GOOGLE_SHEETS_SCRIPT_URL not set):", { timestamp, name, phone, email, service, message });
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
