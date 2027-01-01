export function normalizePhoneNumber(raw: string): string {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  if (/^01[3-9]\d{8}$/.test(cleaned)) {
    return `+88${cleaned}`;
  }
  if (/^8801[3-9]\d{8}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^\+8801[3-9]\d{8}$/.test(cleaned)) {
    return cleaned;
  }
  return cleaned.startsWith("+") ? cleaned : `+${cleaned}`;
}

export function isValidPhoneNumber(raw: string): boolean {
  const normalized = normalizePhoneNumber(raw);
  return /^\+[1-9]\d{7,14}$/.test(normalized);
}

export function isTwilioSmsConfigured(): boolean {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_PHONE_NUMBER?.trim()
  );
}

export function isTwilioWhatsAppConfigured(): boolean {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_WHATSAPP_NUMBER?.trim()
  );
}

async function sendTwilioMessage(params: {
  to: string;
  from: string;
  body: string;
}): Promise<{ sent: boolean; error?: string }> {
  const sid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const token = process.env.TWILIO_AUTH_TOKEN?.trim();
  if (!sid || !token) {
    return { sent: false, error: "Twilio credentials not configured." };
  }

  const auth = Buffer.from(`${sid}:${token}`).toString("base64");
  const form = new URLSearchParams({
    To: params.to,
    From: params.from,
    Body: params.body,
  });

  try {
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(
        sid
      )}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: form.toString(),
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("[messaging] Twilio failed:", res.status, errText);
      return { sent: false, error: "Failed to deliver message." };
    }
    return { sent: true };
  } catch (err) {
    console.error("[messaging] Twilio error:", err);
    return { sent: false, error: "Network error sending message." };
  }
}

export async function sendSms(
  toRaw: string,
  body: string
): Promise<{ sent: boolean; error?: string }> {
  const from = process.env.TWILIO_PHONE_NUMBER?.trim();
  if (!from || !isTwilioSmsConfigured()) {
    return { sent: false, error: "SMS provider not configured." };
  }
  const to = normalizePhoneNumber(toRaw);
  return sendTwilioMessage({ to, from, body });
}

export async function sendWhatsApp(
  toRaw: string,
  body: string
): Promise<{ sent: boolean; error?: string }> {
  const rawFrom = process.env.TWILIO_WHATSAPP_NUMBER?.trim();
  if (!rawFrom || !isTwilioWhatsAppConfigured()) {
    return { sent: false, error: "WhatsApp provider not configured." };
  }
  const from = rawFrom.startsWith("whatsapp:")
    ? rawFrom
    : `whatsapp:${rawFrom}`;
  const normalized = normalizePhoneNumber(toRaw);
  const to = `whatsapp:${normalized}`;
  return sendTwilioMessage({ to, from, body });
}
