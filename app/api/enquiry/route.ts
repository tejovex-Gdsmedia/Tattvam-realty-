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

  const payload = {
    name: body.name?.trim(),
    phone: body.phone?.trim(),
    email: body.email?.trim() || null,
    service: body.service || null,
    message: body.message?.trim() || null,
    receivedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!webhookRes.ok) {
        console.error("Enquiry webhook responded with", webhookRes.status);
        return NextResponse.json({ error: "Could not deliver enquiry." }, { status: 502 });
      }
    } catch (err) {
      console.error("Enquiry webhook request failed:", err);
      return NextResponse.json({ error: "Could not deliver enquiry." }, { status: 502 });
    }
  } else {
    // TODO: set ENQUIRY_WEBHOOK_URL (n8n or Pabbly Connect) in .env.local —
    // until then, enquiries are only logged here and are NOT delivered to
    // email, a sheet, or a CRM.
    console.log("New enquiry (ENQUIRY_WEBHOOK_URL not set):", payload);
  }

  return NextResponse.json({ ok: true });
}
