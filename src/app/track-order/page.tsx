"use client";

import * as React from "react";
import { PackageSearch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface TrackResult {
  orderId: string;
  status: string;
  totalUnits: number;
  destination: string;
  createdAt: string;
}

export default function TrackOrderPage() {
  const [orderId, setOrderId] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<TrackResult | null>(null);

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setBusy(true);
    try {
      const res = await fetch(
        `/api/orders/track?orderId=${encodeURIComponent(orderId.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Order not found.");
      } else {
        setResult(data as TrackResult);
      }
    } catch {
      setError("Network error while checking order status.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-[680px] px-5 pt-28 pb-16">
      <Badge variant="mint" className="mb-3">
        Order Tracking
      </Badge>
      <h1 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
        Track your ORoX pre-order
      </h1>
      <p className="mt-2 text-sm text-orox-muted">
        Enter the Order ID from your confirmation letter (for example,{" "}
        <code className="text-orox-text">ORX-A1B2C3</code>).
      </p>

      <Card className="mt-6 p-6">
        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
          <Input
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="ORX-XXXXXX"
            aria-label="Order ID"
            required
          />
          <Button type="submit" disabled={busy}>
            <PackageSearch className="h-4 w-4" />
            <span>{busy ? "Checking..." : "Track Order"}</span>
          </Button>
        </form>

        {error && (
          <p className="mt-4 text-xs text-red-400">{error}</p>
        )}

        {result && (
          <div className="mt-6 rounded-2xl border border-orox-border bg-orox-bg p-4 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono font-semibold text-orox-text">
                {result.orderId}
              </span>
              <span className="rounded-full border border-[#26E0C7]/35 bg-[#26E0C7]/10 px-3 py-0.5 font-mono text-xs uppercase text-[#26E0C7]">
                {result.status}
              </span>
            </div>
            <p className="text-xs text-orox-muted">
              Units: {result.totalUnits} · Destination:{" "}
              {result.destination || "Confirmed at dispatch"}
            </p>
            <p className="text-xs text-orox-muted">
              Placed: {new Date(result.createdAt).toLocaleDateString()}
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
