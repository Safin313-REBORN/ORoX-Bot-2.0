"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { StrokeCheckbox } from "@/components/ui/StrokeCheckbox";

const USE_CASE_OPTIONS = [
  { value: "desk-buddy", label: "Personal desk buddy" },
  { value: "focus-timer", label: "Focus timer & reminders" },
  { value: "gift", label: "Gift for someone" },
  { value: "developer", label: "Maker / IoT enthusiast" },
  { value: "other", label: "Other" },
] as const;

interface WaitlistFormProps {
  compact?: boolean;
}

export function WaitlistForm({ compact = false }: WaitlistFormProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [country, setCountry] = React.useState("");
  const [useCase, setUseCase] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<{
    type: "success" | "duplicate" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: compact ? undefined : name,
          email,
          country: compact ? undefined : country,
          useCase: compact ? undefined : useCase,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setResult({
          type: "error",
          message: data.error || "Something went wrong. Please try again.",
        });
      } else if (data.status === "duplicate") {
        setResult({
          type: "duplicate",
          message: data.message,
        });
      } else {
        setResult({
          type: "success",
          message: data.message,
        });
        setEmail("");
        setName("");
        setCountry("");
        setUseCase("");
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  if (compact) {
    return (
      <div className="mx-auto mt-6 max-w-md">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
        >
          <Input
            type="email"
            required
            aria-label="Email address"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" disabled={loading} className="shrink-0">
            {loading ? (
              <NewtonsCradleLoader size={20} color="currentColor" label="Joining waitlist" />
            ) : (
              "Join waitlist"
            )}
          </Button>
        </form>
        {result && (
          <p
            role="status"
            className={`mt-3 text-sm ${
              result.type === "error"
                ? "text-red-400"
                : result.type === "duplicate"
                ? "text-amber-300"
                : "text-orox-accent"
            }`}
          >
            {result.message}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="waitlist-name"
          className="mb-1.5 block text-sm font-medium text-orox-text"
        >
          Full name
        </label>
        <Input
          id="waitlist-name"
          type="text"
          required
          placeholder="Alex Rivera"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="waitlist-email"
          className="mb-1.5 block text-sm font-medium text-orox-text"
        >
          Email address
        </label>
        <Input
          id="waitlist-email"
          type="email"
          required
          placeholder="alex@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="waitlist-country"
            className="mb-1.5 block text-sm font-medium text-orox-text"
          >
            Country
          </label>
          <Input
            id="waitlist-country"
            type="text"
            placeholder="e.g. United States, Bangladesh"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          />
        </div>

        <div>
          <span className="mb-2 block text-sm font-medium text-orox-text">
            Primary use case
          </span>
          <div className="grid gap-2.5 sm:grid-cols-2 rounded-xl border border-orox-border bg-orox-bg p-3.5">
            {USE_CASE_OPTIONS.map((opt) => (
              <StrokeCheckbox
                key={opt.value}
                label={opt.label}
                size="1.05rem"
                checked={useCase === opt.value}
                onChange={(checked) =>
                  setUseCase(checked ? opt.value : "")
                }
                labelClassName="text-sm font-normal"
              />
            ))}
          </div>
        </div>
      </div>

      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? (
          <NewtonsCradleLoader size={22} color="currentColor" label="Reserving your spot" />
        ) : (
          "Join the ORoX Waitlist"
        )}
      </Button>

      {result && (
        <div
          role="status"
          className={`rounded-lg border p-3 text-sm ${
            result.type === "error"
              ? "border-red-500/40 bg-red-500/10 text-red-300"
              : result.type === "duplicate"
              ? "border-amber-400/40 bg-amber-400/10 text-amber-200"
              : "border-orox-accent/40 bg-orox-accent/10 text-orox-accent"
          }`}
        >
          {result.message}
        </div>
      )}
    </form>
  );
}
