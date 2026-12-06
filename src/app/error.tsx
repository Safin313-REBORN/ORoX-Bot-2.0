"use client";

import * as React from "react";
import Link from "next/link";
import { ErrorFaceCard } from "@/components/ui/ErrorFaceCard";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-[600px] flex-col items-center px-5 pt-28 pb-20 text-center">
      <ErrorFaceCard />
      <p className="mono mt-4">Something went wrong</p>
      <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-orox-text">
        ORoX ran into an error.
      </h1>
      <p className="mt-3 text-base text-orox-muted">
        Please try again or return to the home page.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="v4-btn inline-flex items-center px-6 py-3 rounded-full bg-[#FF5B2E] text-white text-sm font-medium transition-colors hover:bg-[#ff7448] cursor-pointer"
        >
          Try again
        </button>
        <Link
          href="/"
          className="v4-btn inline-flex items-center px-6 py-3 rounded-full border border-[rgba(255,255,255,0.19)] text-orox-text text-sm font-medium transition-colors hover:bg-[rgba(255,255,255,0.07)]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
