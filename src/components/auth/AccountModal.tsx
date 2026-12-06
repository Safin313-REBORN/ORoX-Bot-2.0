"use client";

import * as React from "react";
import { Eye, LogOut, Mail, Phone, ShieldCheck, X } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function AccountModal() {
  const {
    account,
    guestMode,
    authModalOpen,
    authPromptReason,
    hydrate,
    setAccount,
    enterGuestMode,
    signOut,
    closeAuthModal,
  } = useAuthStore();

  const [authTab, setAuthTab] = React.useState<"phone" | "email">("phone");
  const [emailMode, setEmailMode] = React.useState<"signin" | "signup">("signup");
  const [showGoogleForm, setShowGoogleForm] = React.useState(false);

  const [googleName, setGoogleName] = React.useState("");
  const [googleEmail, setGoogleEmail] = React.useState("");

  const [phoneName, setPhoneName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [otpSent, setOtpSent] = React.useState<string | null>(null);
  const [otpInput, setOtpInput] = React.useState("");

  const [emailName, setEmailName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    hydrate();
  }, [hydrate]);

  React.useEffect(() => {
    if (!authModalOpen) return;
    setError(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuthModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [authModalOpen, closeAuthModal]);

  if (!authModalOpen) return null;

  async function submitAccount(payload: Record<string, unknown>) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not complete account action.");
        return;
      }
      setAccount(data.account);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!otpSent) {
      if (phoneName.trim().length < 2) {
        setError("Please enter your name.");
        return;
      }
      if (!/^\+?[0-9\s\-()]{7,20}$/.test(phone.trim())) {
        setError("Please enter a valid phone number.");
        return;
      }
      const code = String(Math.floor(100000 + Math.random() * 900000));
      setOtpSent(code);
      setOtpInput(code);
      return;
    }

    if (otpInput.trim() !== otpSent) {
      setError("Verification code does not match.");
      return;
    }

    submitAccount({
      provider: "phone",
      name: phoneName,
      phone,
    });
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Account"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div className="relative w-full max-w-[460px] max-h-[90vh] overflow-y-auto rounded-[24px] border border-[rgba(255,255,255,0.12)] bg-[#121214] p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#26E0C7]">
              ORoX Account
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold text-[#F3F3F0]">
              {account ? "Your Account" : "Create account or sign in"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close account modal"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] text-[#8B8B92] hover:text-[#F3F3F0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {authPromptReason && !account && (
          <div className="rounded-xl border border-[#FF5B2E]/40 bg-[#FF5B2E]/10 px-3.5 py-2.5 text-xs text-[#F3F3F0]">
            {authPromptReason}
          </div>
        )}

        {account ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#26E0C7]/30 bg-[#26E0C7]/10 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F3F3F0]">
                <ShieldCheck className="h-4 w-4 text-[#26E0C7]" />
                <span>{account.name}</span>
              </div>
              <p className="text-xs text-[#8B8B92]">
                {account.email || account.phone} · Signed in via {account.provider}
              </p>
              <p className="text-[11px] text-[#26E0C7]">
                Full access unlocked: Buying, Customer Reviews, and Contact.
              </p>
            </div>

            <div className="grid gap-2.5">
              <button
                type="button"
                onClick={enterGuestMode}
                className="w-full flex items-center justify-center gap-2 rounded-full border border-[rgba(255,255,255,0.14)] py-2.5 px-4 text-xs text-[#8B8B92] hover:text-[#F3F3F0] cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Switch to No-Account (View-only) mode</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  signOut();
                  closeAuthModal();
                }}
                className="w-full flex items-center justify-center gap-2 rounded-full border border-red-500/30 py-2.5 px-4 text-xs text-red-300 hover:bg-red-500/10 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Google */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setShowGoogleForm((v) => !v);
                  setError(null);
                }}
                className="w-full flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#111528] hover:bg-[#F3F3F0] transition-colors cursor-pointer"
              >
                <GoogleIcon />
                <span>Continue with Google</span>
              </button>

              {showGoogleForm && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitAccount({
                      provider: "google",
                      name: googleName,
                      email: googleEmail,
                    });
                  }}
                  className="rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] p-4 space-y-3"
                >
                  <Input
                    required
                    placeholder="Full name"
                    value={googleName}
                    onChange={(e) => setGoogleName(e.target.value)}
                  />
                  <Input
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    value={googleEmail}
                    onChange={(e) => setGoogleEmail(e.target.value)}
                  />
                  <Button type="submit" disabled={busy} className="w-full">
                    {busy ? (
                      <NewtonsCradleLoader size={18} color="currentColor" label="Connecting" />
                    ) : (
                      "Confirm Google Account"
                    )}
                  </Button>
                </form>
              )}
            </div>

            <div className="relative flex items-center py-0.5">
              <div className="flex-grow border-t border-[rgba(255,255,255,0.09)]" />
              <span className="mx-3 shrink-0 text-[11px] uppercase tracking-wider text-[#6E6E76]">
                or
              </span>
              <div className="flex-grow border-t border-[rgba(255,255,255,0.09)]" />
            </div>

            {/* Phone vs Direct Email */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#0A0A0B] p-1 border border-[rgba(255,255,255,0.08)]">
              <button
                type="button"
                onClick={() => {
                  setAuthTab("phone");
                  setError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium cursor-pointer ${
                  authTab === "phone"
                    ? "bg-[#1c1c20] text-[#F3F3F0]"
                    : "text-[#8B8B92] hover:text-[#F3F3F0]"
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Phone Number</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab("email");
                  setError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium cursor-pointer ${
                  authTab === "email"
                    ? "bg-[#1c1c20] text-[#F3F3F0]"
                    : "text-[#8B8B92] hover:text-[#F3F3F0]"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Direct Email</span>
              </button>
            </div>

            {authTab === "phone" ? (
              <form onSubmit={handlePhoneSubmit} className="space-y-3">
                <Input
                  required
                  placeholder="Full name"
                  value={phoneName}
                  onChange={(e) => setPhoneName(e.target.value)}
                  disabled={Boolean(otpSent)}
                />
                <Input
                  type="tel"
                  required
                  placeholder="+1 555 234 5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={Boolean(otpSent)}
                />
                {otpSent && (
                  <div className="space-y-2 rounded-xl border border-[#26E0C7]/30 bg-[#26E0C7]/5 p-3">
                    <p className="text-xs text-[#26E0C7]">
                      Verification code (preview): <strong>{otpSent}</strong>
                    </p>
                    <Input
                      required
                      placeholder="Enter 6-digit code"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                    />
                  </div>
                )}
                <Button type="submit" disabled={busy} className="w-full">
                  {busy ? (
                    <NewtonsCradleLoader size={18} color="currentColor" label="Verifying" />
                  ) : otpSent ? (
                    "Verify & Create Account"
                  ) : (
                    "Continue with Phone Number"
                  )}
                </Button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitAccount({
                    provider: "email",
                    mode: emailMode,
                    name: emailMode === "signup" ? emailName : undefined,
                    email,
                    password,
                  });
                }}
                className="space-y-3"
              >
                <div className="flex justify-between text-xs">
                  <span className="text-[#8B8B92]">
                    {emailMode === "signup" ? "Create account" : "Sign in"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setEmailMode((m) => (m === "signup" ? "signin" : "signup"));
                      setError(null);
                    }}
                    className="text-[#FF5B2E] hover:underline cursor-pointer"
                  >
                    {emailMode === "signup"
                      ? "Have an account? Sign in"
                      : "New here? Create account"}
                  </button>
                </div>

                {emailMode === "signup" && (
                  <Input
                    required
                    placeholder="Full name"
                    value={emailName}
                    onChange={(e) => setEmailName(e.target.value)}
                  />
                )}
                <Input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Password (min 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button type="submit" disabled={busy} className="w-full">
                  {busy ? (
                    <NewtonsCradleLoader size={18} color="currentColor" label="Signing in" />
                  ) : emailMode === "signup" ? (
                    "Create Email Account"
                  ) : (
                    "Sign in with Email"
                  )}
                </Button>
              </form>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/40 bg-red-500/10 p-2.5 text-xs text-red-300"
              >
                {error}
              </p>
            )}

            <div className="border-t border-[rgba(255,255,255,0.09)] pt-4 space-y-2">
              <button
                type="button"
                onClick={enterGuestMode}
                className="w-full flex items-center justify-center gap-2 rounded-full border border-[rgba(255,255,255,0.14)] bg-[#0A0A0B] py-2.5 px-4 text-xs font-medium text-[#8B8B92] hover:text-[#F3F3F0] cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>
                  {guestMode
                    ? "Stay in No-Account (View-only) mode"
                    : "Continue without account (View-only mode)"}
                </span>
              </button>
              <p className="text-center text-[11px] text-[#6E6E76]">
                View-only mode lets you explore the site, but buying, posting
                reviews, and contacting require an account.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
