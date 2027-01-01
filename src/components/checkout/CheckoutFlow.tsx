"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy, CreditCard, Lock, ShieldCheck, X, ZoomIn } from "lucide-react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";
import { getCartTotals, useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";
import { Input } from "@/components/ui/input";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { Button } from "@/components/ui/button";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { TruckDeliveryLoader } from "@/components/ui/TruckDeliveryLoader";
import { PayNowButton } from "@/components/ui/PayNowButton";
import { ThankYouEnvelope } from "@/components/ui/ThankYouEnvelope";
import type { PublicAccount } from "@/lib/accounts";

const ACCOUNT_STORAGE_KEY = "orox-account";

type MobileProvider = "bkash" | "nagad" | "rocket" | "upay" | "cellfin";

const MOBILE_PROVIDERS: ReadonlyArray<{
  key: MobileProvider;
  label: string;
  accent: string;
}> = [
    { key: "bkash", label: "bKash", accent: "#E2136E" },
    { key: "nagad", label: "Nagad", accent: "#F26522" },
    { key: "rocket", label: "Rocket / QR", accent: "#8C3494" },
    { key: "upay", label: "Upay", accent: "#F5C400" },
    { key: "cellfin", label: "CellFin", accent: "#008B45" },
  ];

const PAYMENT_LOGO_SRC: Record<MobileProvider, string> = {
  bkash: "/images/payments/bkash.png",
  nagad: "/images/payments/nagad.png",
  rocket: "/images/payments/rocket.png",
  upay: "/images/payments/upay.svg",
  cellfin: "/images/payments/cellfin.png",
};

function PaymentLogo({ provider }: { provider: MobileProvider }) {
  return (
    <img
      src={PAYMENT_LOGO_SRC[provider]}
      alt=""
      aria-hidden="true"
      className="h-5 w-5 shrink-0 rounded-md bg-white object-contain p-[1px]"
    />
  );
}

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
  const [emailMode, setEmailMode] = React.useState<"signin" | "signup">("signin");

  // Email form
  const [emailName, setEmailName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [authBusy, setAuthBusy] = React.useState(false);
  const [authError, setAuthError] = React.useState<string | null>(null);

  // Shipping form
  const [shipName, setShipName] = React.useState("");
  const [shipPhone, setShipPhone] = React.useState("");
  const [shipWhatsapp, setShipWhatsapp] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [city, setCity] = React.useState("");
  const [postalCode, setPostalCode] = React.useState("");
  const [country, setCountry] = React.useState("Bangladesh");
  const [paymentMethod, setPaymentMethod] = React.useState<"cod" | "mobile_payment" | "card">("cod");
  const [mobileProvider, setMobileProvider] = React.useState<MobileProvider>("bkash");
  const [copiedBkash, setCopiedBkash] = React.useState(false);
  const [qrZoomOpen, setQrZoomOpen] = React.useState(false);
  const [paymentTrxId, setPaymentTrxId] = React.useState("");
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

  const { totalQty, subtotal } = getCartTotals(items);

  React.useEffect(() => {
    hydrate();
    hydrateAuth();
  }, [hydrate, hydrateAuth]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const paymentStatus = params.get("payment");
    const returnedOrderId = params.get("orderId") || "";
    if (!paymentStatus) return;

    if (paymentStatus === "success") {
      clearCart();
      setOrderDone({
        orderId: returnedOrderId || "ORX-PAID",
        itemsSummary: "ORoX Hardware Order",
        shippingAddress: "Confirmed via SSLCommerz",
        subtotalUsd: subtotal,
        message: "Card payment confirmed! Your ORoX is on the way.",
      });
    } else if (paymentStatus === "cancelled") {
      setOrderError("Card payment was cancelled. You can try again or choose another method.");
    } else if (paymentStatus === "failed") {
      setOrderError("Card payment could not be verified. Please try again.");
    }

    params.delete("payment");
    params.delete("orderId");
    const clean = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${clean ? `?${clean}` : ""}`
    );
  }, [clearCart, subtotal]);

  React.useEffect(() => {
    if (account?.name && !shipName) {
      setShipName(account.name);
    }
    if (account?.phone && !shipPhone) {
      setShipPhone(account.phone);
    }
  }, [account, shipName, shipPhone]);

  function saveSignedInAccount(acc: PublicAccount) {
    setAccount(acc);
    setShipName(acc.name);
    setAuthError(null);
  }

  function handleSignOut() {
    signOut();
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
      if (paymentMethod === "card") {
        const initRes = await fetch("/api/payment/sslcommerz/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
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
        const initData = (await initRes.json()) as {
          gatewayUrl?: string;
          error?: string;
        };
        if (!initRes.ok || !initData.gatewayUrl) {
          setOrderError(
            initData.error || "Could not start SSLCommerz card checkout."
          );
          return;
        }
        window.location.href = initData.gatewayUrl;
        return;
      }

      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          account,
          shipping: {
            name: shipName,
            phone: shipPhone,
            whatsapp: shipWhatsapp,
            address,
            city,
            postalCode,
            country,
          },
          payment: {
            method: paymentMethod,
            provider:
              paymentMethod === "mobile_payment" ? mobileProvider : "cod",
            transactionId:
              paymentMethod === "mobile_payment"
                ? paymentTrxId.trim()
                : undefined,
          },
          items,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setOrderError(orderData.error || "Could not place order.");
        return;
      }

      const mailtoHref = orderData.emailSent
        ? undefined
        : `${COMPANY_MAILTO}?subject=${encodeURIComponent(
          `[ORoX Order] ${orderData.orderId} - $${orderData.subtotalUsd}`
        )}&body=${encodeURIComponent(
          `Order ID: ${orderData.orderId}\nCustomer: ${account.name} (${account.email || account.phone || ""
          })\nItems: ${orderData.itemsSummary}\nSubtotal: $${orderData.subtotalUsd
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
            Order ID: {orderDone.orderId} · ৳{orderDone.subtotalUsd.toLocaleString("en-BD")} BDT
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

            {/* Continue with Google (Direct Google Cloud Console OAuth) */}
            <button
              type="button"
              onClick={() => {
                window.location.href = "/api/auth/google?next=/checkout";
              }}
              className="w-full flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3.5 text-sm font-medium text-[#111528] hover:bg-[#F3F3F0] transition-colors cursor-pointer"
            >
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[rgba(255,255,255,0.09)]" />
              <span className="mx-3 shrink-0 text-xs uppercase tracking-wider text-[#6E6E76]">
                or
              </span>
              <div className="flex-grow border-t border-[rgba(255,255,255,0.09)]" />
            </div>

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
                  minLength={8}
                  placeholder="Password (min 8 characters)"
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

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    required
                    value={shipPhone}
                    onChange={(e) => setShipPhone(e.target.value)}
                    placeholder="+880 1712-345678"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    WhatsApp Number
                  </label>
                  <Input
                    type="tel"
                    value={shipWhatsapp}
                    onChange={(e) => setShipWhatsapp(e.target.value)}
                    placeholder="Same as phone if blank"
                  />
                </div>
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
                    Postal Code (Optional)
                  </label>
                  <Input
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="1205"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#8B8B92]">
                    Country
                  </label>
                  <CustomSelect
                    value={country}
                    onChange={setCountry}
                    options={[
                      { value: "Bangladesh", label: "Bangladesh" },
                      { value: "United States", label: "United States" },
                      { value: "United Kingdom", label: "United Kingdom" },
                      { value: "Canada", label: "Canada" },
                      { value: "Australia", label: "Australia" },
                      { value: "United Arab Emirates", label: "United Arab Emirates" },
                      { value: "Saudi Arabia", label: "Saudi Arabia" },
                      { value: "Singapore", label: "Singapore" },
                      { value: "Malaysia", label: "Malaysia" },
                      { value: "India", label: "India" },
                      { value: "Germany", label: "Germany" },
                      { value: "Other", label: "Other" },
                    ]}
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3 rounded-2xl border border-[rgba(255,255,255,0.09)] bg-[#141418] p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#26E0C7]">
                  Payment Method
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition cursor-pointer ${paymentMethod === "cod"
                      ? "border-[#26E0C7] bg-[#26E0C7]/15 text-[#F3F3F0]"
                      : "border-[rgba(255,255,255,0.1)] bg-[#101014] text-[#8B8B92] hover:border-white/25"
                      }`}
                  >
                    Cash on Delivery
                    <span className="mt-0.5 block text-[10px] font-normal text-[#8B8B92]">
                      Pay when ORoX arrives
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("mobile_payment")}
                    className={`rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition cursor-pointer ${paymentMethod === "mobile_payment"
                      ? "border-[#FF5B2E] bg-[#FF5B2E]/15 text-[#F3F3F0]"
                      : "border-[rgba(255,255,255,0.1)] bg-[#101014] text-[#8B8B92] hover:border-white/25"
                      }`}
                  >
                    Mobile Payment
                    <span className="mt-0.5 block text-[10px] font-normal text-[#8B8B92]">
                      bKash / Nagad / Rocket / Upay / CellFin
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#101014]/60 px-3.5 py-3 text-left text-xs font-semibold text-[#8B8B92] opacity-70 cursor-not-allowed"
                  >
                    <span className="flex items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1.5">
                        <CreditCard className="h-3.5 w-3.5 text-[#60A5FA]/70" />
                        <span>Card</span>
                      </span>
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-medium text-amber-300">
                        Coming soon
                      </span>
                    </span>
                    <span className="mt-0.5 block text-[10px] font-normal text-[#8B8B92]">
                      Will be coming soon
                    </span>
                  </button>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-2.5 pt-2 border-t border-[rgba(255,255,255,0.08)]">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-3.5 py-3">
                      <div className="flex items-center gap-2.5">
                        <CreditCard className="h-5 w-5 text-[#60A5FA] shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-[#F3F3F0]">
                            Debit / Credit Card ({formatUsd(subtotal)})
                          </p>
                          <p className="text-[11px] text-[#8B8B92]">
                            Secure card checkout via Visa, Mastercard, or American Express
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px] font-semibold">
                        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#F3F3F0]">VISA</span>
                        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#F3F3F0]">MC</span>
                        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#F3F3F0]">AMEX</span>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "mobile_payment" && (
                  <div className="space-y-3 pt-2 border-t border-[rgba(255,255,255,0.08)]">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {MOBILE_PROVIDERS.map(({ key, label }) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setMobileProvider(key)}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${mobileProvider === key
                            ? "border-[#FF5B2E] bg-[#FF5B2E]/20 text-white"
                            : "border-[rgba(255,255,255,0.1)] bg-[#101014] text-[#8B8B92] hover:text-white"
                            }`}
                        >
                          <PaymentLogo provider={key} />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>

                    {mobileProvider !== "rocket" && (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <PaymentLogo provider={mobileProvider} />
                          <div>
                            <p className="text-[11px] font-medium text-[#F3F3F0]">
                              Send {formatUsd(subtotal)} to{" "}
                              {MOBILE_PROVIDERS.find((p) => p.key === mobileProvider)?.label} (Personal)
                            </p>
                            <p className="font-mono text-sm font-semibold text-[#26E0C7]">
                              +880 1763-609992
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText("+8801763609992");
                            setCopiedBkash(true);
                            setTimeout(() => setCopiedBkash(false), 1800);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 px-2.5 py-1.5 text-[11px] font-medium text-[#F3F3F0] hover:bg-black/50 cursor-pointer shrink-0"
                        >
                          {copiedBkash ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#26E0C7]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {mobileProvider === "rocket" && (
                      <div className="space-y-3 rounded-xl border border-[#8C3494]/40 bg-[#8C3494]/10 p-3.5">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-medium text-[#F3F3F0]">
                              Send {formatUsd(subtotal)} via Rocket / BanglaQR / NexusPay
                            </p>
                            <p className="text-[11px] text-[#8B8B92]">
                              SAHARIA HASSAN SAFIN ·{" "}
                              <span className="font-mono font-semibold text-[#F3F3F0]">
                                017636099923
                              </span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText("017636099923");
                              setCopiedBkash(true);
                              setTimeout(() => setCopiedBkash(false), 1800);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 px-2.5 py-1.5 text-[11px] font-medium text-[#F3F3F0] hover:bg-black/50 cursor-pointer shrink-0"
                          >
                            {copiedBkash ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#26E0C7]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setQrZoomOpen(true)}
                          aria-label="Enlarge payment QR code"
                          className="group relative mx-auto block w-full max-w-[230px] overflow-hidden rounded-xl bg-white p-1.5 shadow-lg transition-transform hover:scale-[1.02] cursor-zoom-in"
                        >
                          <img
                            src="/images/payment-qr.jpg"
                            alt="Beneficiary QR - SAHARIA HASSAN SAFIN (017636099923) - Rocket, NexusPay, BanglaQR"
                            className="w-full h-auto rounded-lg object-contain"
                          />
                          <span className="mt-1 flex items-center justify-center gap-1 pb-0.5 text-[11px] font-medium text-neutral-600 group-hover:text-neutral-900">
                            <ZoomIn className="h-3 w-3" />
                            <span>Tap to enlarge QR</span>
                          </span>
                        </button>
                      </div>
                    )}

                    <div>
                      <label className="mb-1 block text-[11px] text-[#8B8B92]">
                        {mobileProvider.toUpperCase()} Sender Number / Transaction ID (Optional)
                      </label>
                      <Input
                        value={paymentTrxId}
                        onChange={(e) => setPaymentTrxId(e.target.value)}
                        placeholder={`Enter ${mobileProvider.toUpperCase()} number or TrxID`}
                      />
                    </div>
                  </div>
                )}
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
                    : paymentMethod === "cod"
                      ? `Place Order (COD) · ${formatUsd(subtotal)}`
                      : paymentMethod === "card"
                        ? `Pay by Card · ${formatUsd(subtotal)}`
                        : `Confirm ${mobileProvider.toUpperCase()} Payment · ${formatUsd(subtotal)}`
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
                  {formatUsd(color.priceUsd * it.qty)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-t border-[rgba(255,255,255,0.09)] pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-[#8B8B92]">
            <span>Shipping</span>
            <span>Outside Dhaka: 7 days · Intl: Working</span>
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

      {qrZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Payment QR Code"
          onClick={() => setQrZoomOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setQrZoomOpen(false);
          }}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[420px] rounded-2xl bg-white p-2.5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setQrZoomOpen(false)}
              aria-label="Close QR preview"
              className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#141418] text-white shadow-lg hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src="/images/payment-qr.jpg"
              alt="Beneficiary QR - SAHARIA HASSAN SAFIN (017636099923) - Rocket, NexusPay, BanglaQR"
              className="w-full h-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
