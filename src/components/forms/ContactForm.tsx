"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";
import { useAuthStore } from "@/store/authStore";

export function ContactForm() {
  const { account, hydrated, openAuthModal } = useAuthStore();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState<{
    type: "success" | "error";
    text: string;
    mailtoHref?: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!account) {
      openAuthModal(
        "Create an account to send a contact message. View-only mode only allows browsing."
      );
      return;
    }
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Could not send message. Please check your inputs.",
        });
      } else {
        const mailtoHref = data.emailSent
          ? undefined
          : `${COMPANY_MAILTO}?subject=${encodeURIComponent(
              `[ORoX Contact] ${subject}`
            )}&body=${encodeURIComponent(
              `Name: ${name}\nEmail: ${email}\n\n${message}`
            )}`;
        setStatus({ type: "success", text: data.message, mailtoHref });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus({ type: "error", text: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-orox-text"
          >
            Name
          </label>
          <Input
            id="contact-name"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-orox-text"
          >
            Email
          </label>
          <Input
            id="contact-email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-sm font-medium text-orox-text"
        >
          Subject
        </label>
        <Input
          id="contact-subject"
          required
          placeholder="Partnership, press, or product question"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-orox-text"
        >
          Message
        </label>
        <Textarea
          id="contact-message"
          rows={5}
          required
          placeholder="How can we help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {hydrated && !account ? (
        <div className="rounded-xl border border-[#FF5B2E]/35 bg-[#FF5B2E]/10 p-4 space-y-3 text-center">
          <p className="text-xs text-[#F3F3F0]">
            Account required to contact us. In view-only mode you can browse the
            site, but sending messages requires an account.
          </p>
          <Button
            type="button"
            onClick={() =>
              openAuthModal(
                "Create an account to send a message to the ORoX team."
              )
            }
            className="w-full"
          >
            Create Account / Sign In to Send Message
          </Button>
        </div>
      ) : (
        <Button type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? (
            <NewtonsCradleLoader size={22} color="currentColor" label="Sending message" />
          ) : (
            "Send message"
          )}
        </Button>
      )}

      <p className="text-center text-xs text-orox-muted">
        Or email us directly at{" "}
        <a
          href={COMPANY_MAILTO}
          className="text-orox-text underline underline-offset-4 hover:text-[#26E0C7] transition-colors"
        >
          {COMPANY_EMAIL}
        </a>
      </p>

      {status && (
        <div
          role="status"
          className={`rounded-xl border p-3 text-sm ${
            status.type === "error"
              ? "border-red-500/40 bg-red-500/10 text-red-300"
              : "border-[#26E0C7]/40 bg-[#26E0C7]/10 text-[#26E0C7]"
          }`}
        >
          <p>{status.text}</p>
          {status.mailtoHref && (
            <p className="mt-2">
              <a
                href={status.mailtoHref}
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                Open in your email app to send to {COMPANY_EMAIL} &rarr;
              </a>
            </p>
          )}
        </div>
      )}
    </form>
  );
}
