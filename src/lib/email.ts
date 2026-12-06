import nodemailer from "nodemailer";
import { COMPANY_EMAIL } from "@/config/site";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getSmtpTransporter() {
  const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
  if (!pass) return null;

  const user = process.env.SMTP_USER || process.env.GMAIL_USER || COMPANY_EMAIL;
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

async function sendEmail(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<{ sent: boolean }> {
  const from = process.env.RESEND_FROM_EMAIL || `ORoX <${COMPANY_EMAIL}>`;

  // 1. Prefer Gmail / SMTP when configured
  const transporter = getSmtpTransporter();
  if (transporter) {
    try {
      const smtpFrom = process.env.SMTP_FROM || process.env.SMTP_USER || COMPANY_EMAIL;
      await transporter.sendMail({
        from: `ORoX <${smtpFrom}>`,
        to: params.to,
        replyTo: params.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
      });
      return { sent: true };
    } catch (err) {
      console.error("[email] SMTP send failed:", err);
      return { sent: false };
    }
  }

  // 2. Fallback to Resend API if RESEND_API_KEY is configured
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
    });

    return { sent: res.ok };
  } catch (err) {
    console.error("[email] Resend send failed:", err);
    return { sent: false };
  }
}

export async function sendWaitlistConfirmation(params: {
  email: string;
  name?: string;
}): Promise<{ sent: boolean }> {
  const greeting = params.name ? `Hi ${escapeHtml(params.name)},` : "Hi there,";
  const textGreeting = params.name ? `Hi ${params.name},` : "Hi there,";

  return sendEmail({
    to: params.email,
    subject: "You're on the ORoX waitlist!",
    text: `${textGreeting}\n\nThanks for joining the ORoX early-access waitlist. We'll share launch updates, hardware milestones, and early pricing details as soon as they're ready.\n\nQuestions? Email us at ${COMPANY_EMAIL}.\n\n— The ORoX Team`,
    html: `<p>${greeting}</p><p>Thanks for joining the ORoX early-access waitlist. We'll share launch updates, hardware milestones, and early pricing details as soon as they're ready.</p><p>Questions? Email us at <a href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a>.</p><p>— The ORoX Team</p>`,
  });
}

export async function sendContactNotification(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ sent: boolean }> {
  const to = process.env.CONTACT_TO_EMAIL || COMPANY_EMAIL;

  return sendEmail({
    to,
    replyTo: params.email,
    subject: `[ORoX Contact] ${params.subject}`,
    text: `From: ${params.name} (${params.email})\nSubject: ${params.subject}\n\n${params.message}`,
    html: `<p><strong>From:</strong> ${escapeHtml(params.name)} (${escapeHtml(params.email)})</p><p><strong>Subject:</strong> ${escapeHtml(params.subject)}</p><p>${escapeHtml(params.message).replaceAll("\n", "<br />")}</p>`,
  });
}

export async function sendOrderNotification(params: {
  orderId: string;
  customerName: string;
  customerContact: string;
  provider: string;
  itemsSummary: string;
  subtotalUsd: number;
  shippingAddress: string;
  replyTo?: string;
}): Promise<{ sent: boolean }> {
  const to = process.env.CONTACT_TO_EMAIL || COMPANY_EMAIL;

  return sendEmail({
    to,
    replyTo: params.replyTo,
    subject: `[ORoX Order] ${params.orderId} - ৳${params.subtotalUsd}`,
    text: [
      `Order ID: ${params.orderId}`,
      `Customer: ${params.customerName} (${params.customerContact} via ${params.provider})`,
      `Items: ${params.itemsSummary}`,
      `Subtotal: ৳${params.subtotalUsd} BDT`,
      `Shipping Address: ${params.shippingAddress}`,
    ].join("\n"),
    html: `<h2>New ORoX Order: ${escapeHtml(params.orderId)}</h2>
<p><strong>Customer:</strong> ${escapeHtml(params.customerName)} (${escapeHtml(params.customerContact)} via ${escapeHtml(params.provider)})</p>
<p><strong>Items:</strong> ${escapeHtml(params.itemsSummary)}</p>
<p><strong>Subtotal:</strong> ৳${params.subtotalUsd} BDT</p>
<p><strong>Shipping Address:</strong> ${escapeHtml(params.shippingAddress)}</p>`,
  });
}
