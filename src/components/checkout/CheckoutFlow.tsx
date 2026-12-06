"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Lock, Mail, Phone, ShieldCheck } from "lucide-react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";
import { getCartTotals, useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { createCheckoutSession } from "@/app/shop/orox/actions";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { TruckDeliveryLoader } from "@/components/ui/TruckDeliveryLoader";
import { PayNowButton } from "@/components/ui/PayNowButton";
import { ThankYouEnvelope } from "@/components/ui/ThankYouEnvelope";
import type { PublicAccount } from "@/lib/accounts";

const ACCOUNT_STORAGE_KEY = "orox-account";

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

export function CheckoutFlow() {
  const { items, hydrated, hydrate, clearCart } = useCartStore();
  const {
    account,
    hydrate: hydrateAuth,
    setAccount,
    signOut,
  } = useAuthStore();
  const [authTab, setAuthTab] = React.useState<"phone" | "email">("phone");
  const [emailMode, setEmailMode] = React.useState<"signin" | "signup">("signin");
  const [showGoogleForm, setShowGoogleForm] = React.useState(false);

  // Google form
  const [googleName, setGoogleName] = React.useState("");
  const [googleEmail, setGoogleEmail] = React.useState("");

  // Phone form
  const [phoneName, setPhoneName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [otpSent, setOtpSent] = React.useState<string | null>(null);
  const [otpInput, setOtpInput] = React.useState("");

  // Email form
  const [emailName, setEmailName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [authBusy, setAuthBusy] = React.useState(false);
  const [authError, setAuthError] = React.useState<string | null>(null);

  // Shipping form
  const [shipName, setShipName] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [city, setCity] = React.useState("");
  const [postalCode, setPostalCode] = React.useState("");
  const [country, setCountry] = React.useState("");
  const [placingOrder, setPlacingOrder] = React.useState(false);
  const [orderDone, setOrderDone] = React.useState<{
    orderId: string;
    message: string;
    mailtoHref?: string;
    itemsSummary: string;
    shippingAddress: string;
    subtotalUsd: number;
  } | null>(null);
  const [orderError, setOrderError] = React.useState<string | null>(null);

  React.useEffect(() => {
    hydrate();
    hydrateAuth();
  }, [hydrate, hydrateAuth]);

  React.useEffect(() => {
    if (account?.name && !shipName) {
      setShipName(account.name);
    }
  }, [account, shipName]);

  const { totalQty, subtotal } = getCartTotals(items);

  function saveSignedInAccount(acc: PublicAccount) {
    setAccount(acc);
    setShipName(acc.name);
    setAuthError(null);
  }

  function handleSignOut() {
    signOut();
    setOtpSent(null);
    setOtpInput("");
  }

  async function submitAccount(payload: Record<string, unknown>) {
    setAuthBusy(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/auth/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Could not complete sign in.");
        return;
      }
      saveSignedInAccount(data.account);
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setAuthBusy(false);
    }
  }

  function handleGoogleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitAccount({
      provider: "google",
      name: googleName,
      email: googleEmail,
    });
  }

  function handlePhoneStep(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    if (!otpSent) {
      if (phoneName.trim().length < 2) {
        setAuthError("Please enter your name.");
        return;
      }
      if (!/^\+?[0-9\s\-()]{7,20}$/.test(phone.trim())) {
        setAuthError("Please enter a valid phone number.");
        return;
      }
      const code = String(Math.floor(100000 + Math.random() * 900000));
      setOtpSent(code);
      setOtpInput(code);
      return;
    }

    if (otpInput.trim() !== otpSent) {
      setAuthError("Verification code does not match. Please try again.");
      return;
    }

    submitAccount({
      provider: "phone",
      name: phoneName,
      phone,
    });
  }

  function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitAccount({
      provider: "email",
      mode: emailMode,
      name: emailMode === "signup" ? emailName : undefined,
      email,
      password,
    });
  }

  async function handleShippingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0 || !account) return;
    setPlacingOrder(true);
    setOrderError(null);

    try {
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          account,
          shipping: {
            name: shipName,
            address,
            city,
            postalCode,
            country,
          },
          items,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setOrderError(orderData.error || "Could not place order.");
        return;
      }

      const stripeRes = await createCheckoutSession({ items });
      if (stripeRes.ok && stripeRes.url) {
        window.location.href = stripeRes.url;
        return;
      }

      const mailtoHref = orderData.emailSent
        ? undefined
        : `${COMPANY_MAILTO}?subject=${encodeURIComponent(
            `[ORoX Order] ${orderData.orderId} - $${orderData.subtotalUsd}`
          )}&body=${encodeURIComponent(
            `Order ID: ${orderData.orderId}\nCustomer: ${account.name} (${
              account.email || account.phone || ""
            })\nItems: ${orderData.itemsSummary}\nSubtotal: $${
              orderData.subtotalUsd
            } USD\nShipping: ${orderData.shippingAddress}`
          )}`;

      clearCart();
      setOrderDone({
        orderId: orderData.orderId,
        itemsSummary: orderData.itemsSummary,
        shippingAddress: orderData.shippingAddress,
        subtotalUsd: orderData.subtotalUsd,
        mailtoHref,
        message: orderData.emailSent
          ? `Your order is on the way! Order details have been sent to ${COMPANY_EMAIL}.`
          : "Your order has been placed and saved!",
      });
    } catch {
      setOrderError("Could not submit shipping details. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  }

  if (orderDone) {
    return (
      <div className="mx-auto max-w-[640px] rounded-[24px] border border-[#26E0C7]/35 bg-[#121214] p-8 text-center space-y-5">
        <TruckDeliveryLoader />

        <ThankYouEnvelope customerName={account?.name} />

        <div className="inline-flex items-center gap-2 rounded-full border border-[#26E0C7]/35 bg-[#26E0C7]/10 px-3 py-1 text-xs text-[#26E0C7]">
          <Check className="h-3.5 w-3.5" />
          <span>Order Placed</span>
        </div>

        <h1 className="font-heading text-3xl font-bold text-[#F3F3F0]">
          Your ORoX is on the way!
        </h1>
        <p className="text-sm text-[#8B8B92] leading-relaxed">
          {orderDone.message}
        </p>

        <div className="rounded-xl border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] p-4 text-xs text-[#8B8B92] space-y-1.5 text-left">
          <p className="text-[#F3F3F0] font-medium">
            Order ID: {orderDone.orderId} · ${orderDone.subtotalUsd} USD
          </p>
          <p>Items: {orderDone.itemsSummary}</p>
          <p>
            Account: {account?.name} ({account?.email || account?.phone})
          </p>
          <p>Deliver to: {orderDone.shippingAddress}</p>
        </div>

        {orderDone.mailtoHref && (
          <p className="text-xs">
            <a
              href={orderDone.mailtoHref}
              className="text-[#26E0C7] underline underline-offset-4 hover:text-white transition-colors"
            >
              Send order details to {COMPANY_EMAIL} via email app &rarr;
            </a>
          </p>
        )}

        <Link href="/shop/orox" className="inline-block">
          <Button variant="outline">Back to ORoX Shop</Button>
        </Link>
      </div>
    );
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-[540px] rounded-[24px] border border-[rgba(255,255,255,0.09)] bg-[#121214] p-8 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-[#F3F3F0]">
          Your cart is empty
        </h1>
        <p className="text-sm text-[#8B8B92]">
          Add ORoX to your cart first before continuing to account &amp; shipping.
        </p>
        <Link href="/shop/orox" className="inline-block">
          <Button>Explore ORoX v1</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr] items-start">
      <div className="rounded-[24px] border border-[rgba(255,255,255,0.09)] bg-[#121214] p-6 sm:p-8 space-y-6">
        {!account ? (
          <>
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF5B2E]">
                Step 1 of 2 · Account
              </p>
              <h1 className="font-heading text-2xl font-bold text-[#F3F3F0] sm:text-3xl">
                Create an account or sign in
              </h1>
              <p className="text-sm text-[#8B8B92]">
                Sign in to save your shipping address and track your ORoX order.
              </p>
            </div>

            {/* Continue with Google */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setShowGoogleForm((v) => !v);
                  setAuthError(null);
                }}
                className="w-full flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3.5 text-sm font-medium text-[#111528] hover:bg-[#F3F3F0] transition-colors cursor-pointer"
              >
                <GoogleIcon />
                <span>Continue with Google</span>
              </button>

              {showGoogleForm && (
                <form
                  onSubmit={handleGoogleSubmit}
                  className="rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] p-4 space-y-3"
                >
                  <p className="text-xs text-[#8B8B92]">
                    Enter your Google account details to continue:
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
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
                  </div>
                  <Button
                    type="submit"
                    disabled={authBusy}
                    className="w-full"
                  >
                    {authBusy ? (
                      <NewtonsCradleLoader size={18} color="currentColor" label="Connecting Google" />
                    ) : (
                      "Confirm Google Account"
                    )}
                  </Button>
                </form>
              )}
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[rgba(255,255,255,0.09)]" />
              <span className="mx-3 shrink-0 text-xs uppercase tracking-wider text-[#6E6E76]">
                or
              </span>
              <div className="flex-grow border-t border-[rgba(255,255,255,0.09)]" />
            </div>

            {/* Switcher: Phone Number vs Direct Email Sign In */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#0A0A0B] p-1 border border-[rgba(255,255,255,0.08)]">
              <button
                type="button"
                onClick={() => {
                  setAuthTab("phone");
                  setAuthError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium transition-colors cursor-pointer ${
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
                  setAuthError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  authTab === "email"
                    ? "bg-[#1c1c20] text-[#F3F3F0]"
                    : "text-[#8B8B92] hover:text-[#F3F3F0]"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Direct Email Sign In</span>
              </button>
            </div>

            {authTab === "phone" ? (
              <form onSubmit={handlePhoneStep} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Full Name
                  </label>
                  <Input
                    required
                    placeholder="Your full name"
                    value={phoneName}
                    onChange={(e) => setPhoneName(e.target.value)}
                    disabled={Boolean(otpSent)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    required
                    placeholder="+1 555 234 5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={Boolean(otpSent)}
                  />
                </div>

                {otpSent && (
                  <div className="space-y-2 rounded-xl border border-[#26E0C7]/30 bg-[#26E0C7]/5 p-3.5">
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

                <Button type="submit" size="lg" disabled={authBusy} className="w-full">
                  {authBusy ? (
                    <NewtonsCradleLoader size={20} color="currentColor" label="Verifying" />
                  ) : otpSent ? (
                    "Verify & Create Account"
                  ) : (
                    "Continue with Phone Number"
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#8B8B92]">
                    {emailMode === "signin"
                      ? "Sign in with your email & password"
                      : "Create a new account with email"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setEmailMode((m) => (m === "signin" ? "signup" : "signin"));
                      setAuthError(null);
                    }}
                    className="text-[#FF5B2E] hover:underline cursor-pointer"
                  >
                    {emailMode === "signin"
                      ? "Need an account? Sign up"
                      : "Already have an account? Sign in"}
                  </button>
                </div>

                {emailMode === "signup" && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                      Full Name
                    </label>
                    <Input
                      required
                      placeholder="Your full name"
                      value={emailName}
                      onChange={(e) => setEmailName(e.target.value)}
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Password
                  </label>
                  <Input
                    type="password"
                    required
                    minLength={6}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <Button type="submit" size="lg" disabled={authBusy} className="w-full">
                  {authBusy ? (
                    <NewtonsCradleLoader size={20} color="currentColor" label="Signing in" />
                  ) : emailMode === "signin" ? (
                    "Sign in with Email"
                  ) : (
                    "Create Email Account"
                  )}
                </Button>
              </form>
            )}

            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300"
              >
                {authError}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#26E0C7]/30 bg-[#26E0C7]/10 px-4 py-3 text-xs">
              <div className="flex items-center gap-2.5 text-[#F3F3F0]">
                <ShieldCheck className="h-4 w-4 text-[#26E0C7]" />
                <span>
                  Signed in as <strong>{account.name}</strong> (
                  {account.email || account.phone} · {account.provider})
                </span>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-[#26E0C7] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Switch account
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#26E0C7]">
                Step 2 of 2 · Shipping
              </p>
              <h1 className="font-heading text-2xl font-bold text-[#F3F3F0] sm:text-3xl">
                Shipping details
              </h1>
              <p className="text-sm text-[#8B8B92]">
                Where should we ship your ORoX desk companion?
              </p>
            </div>

            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                  Recipient Full Name
                </label>
                <Input
                  required
                  value={shipName}
                  onChange={(e) => setShipName(e.target.value)}
                  placeholder="Full name"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                  Street Address
                </label>
                <Input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="123 Desk Street, Apt 4B"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    City
                  </label>
                  <Input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Postal Code
                  </label>
                  <Input
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10001"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Country
                  </label>
                  <Input
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="United States"
                  />
                </div>
              </div>

              {orderError && (
                <p className="text-xs text-red-300">{orderError}</p>
              )}

              <PayNowButton
                type="submit"
                disabled={placingOrder}
                label={
                  placingOrder
                    ? "Processing order..."
                    : `Pay Now · ${formatUsd(subtotal)}`
                }
              />
            </form>
          </>
        )}
      </div>

      {/* Order Summary */}
      <aside className="rounded-[24px] border border-[rgba(255,255,255,0.09)] bg-[#121214] p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.09)] pb-4">
          <h2 className="font-heading text-lg font-semibold text-[#F3F3F0]">
            Order Summary
          </h2>
          <span className="text-xs text-[#8B8B92]">{totalQty} item(s)</span>
        </div>

        <div className="space-y-3">
          {items.map((it) => {
            const color =
              OROX_PRODUCT.colors[it.colorIndex] ?? OROX_PRODUCT.colors[0];
            return (
              <div
                key={it.colorIndex}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-11 w-11 rounded-xl shrink-0"
                    style={{
                      background: `radial-gradient(circle at 30% 25%, ${color.palette[0]}, ${color.palette[2]})`,
                    }}
                  />
                  <div>
                    <p className="font-medium text-[#F3F3F0]">
                      {OROX_PRODUCT.name} · {color.name}
                    </p>
                    <p className="text-xs text-[#8B8B92]">Qty {it.qty}</p>
                  </div>
                </div>
                <span className="font-medium text-[#F3F3F0]">
                  {formatUsd(OROX_PRODUCT.priceUsd * it.qty)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-t border-[rgba(255,255,255,0.09)] pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-[#8B8B92]">
            <span>Shipping</span>
            <span>Calculated next</span>
          </div>
          <div className="flex justify-between text-base font-semibold text-[#F3F3F0]">
            <span>Subtotal</span>
            <span>{formatUsd(subtotal)}</span>
          </div>
        </div>

        <p className="flex items-center gap-2 text-[11px] text-[#6E6E76]">
          <Lock className="h-3.5 w-3.5 shrink-0" />
          <span>Encrypted session · Offline-first ORoX hardware pre-order</span>
        </p>
      </aside>
    </div>
  );
}
