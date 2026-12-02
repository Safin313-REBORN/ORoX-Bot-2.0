export async function sendWaitlistConfirmation(params: {
  email: string;
  name?: string;
}): Promise<{ sent: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "ORoX <hello@orox.example.com>";

  if (!apiKey) {
    return { sent: false };
  }

  const greeting = params.name ? `Hi ${params.name},` : "Hi there,";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [params.email],
      subject: "You're on the ORoX waitlist!",
      html: `<p>${greeting}</p><p>Thanks for joining the ORoX early-access waitlist. We'll share launch updates, hardware milestones, and early pricing details as soon as they're ready.</p><p>— The ORoX Team</p>`,
    }),
  });

  return { sent: res.ok };
}

export async function sendContactNotification(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ sent: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "hello@orox.example.com";
  const from = process.env.RESEND_FROM_EMAIL || "ORoX <hello@orox.example.com>";

  if (!apiKey) {
    return { sent: false };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: params.email,
      subject: `[ORoX Contact] ${params.subject}`,
      html: `<p><strong>From:</strong> ${params.name} (${params.email})</p><p>${params.message}</p>`,
    }),
  });

  return { sent: res.ok };
}
