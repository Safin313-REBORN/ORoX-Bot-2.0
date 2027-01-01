"use client";

import * as React from "react";
import { Camera, Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { StarRating } from "@/components/ui/StarRating";
import { useAuthStore } from "@/store/authStore";
import type { GalleryReview } from "@/lib/gallery";

export interface CustomerGalleryProps {
  initialReviews: GalleryReview[];
}

export function CustomerGallery({ initialReviews }: CustomerGalleryProps) {
  const { account, openAuthModal } = useAuthStore();
  const [reviews, setReviews] = React.useState<GalleryReview[]>(initialReviews);
  const [showForm, setShowForm] = React.useState(false);

  const [name, setName] = React.useState("");
  const [colorway, setColorway] = React.useState("Combo");
  const [rating, setRating] = React.useState(5);
  const [review, setReview] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file (PNG, JPG, or WEBP).");
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setError("Image must be smaller than 2.5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!account) {
      openAuthModal(
        "Create an account to post a photo and review in the Customer Gallery."
      );
      return;
    }

    if (!imageUrl) {
      setError("Please upload a photo with your ORoX robot.");
      return;
    }

    setBusy(true);
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          rating,
          review,
          imageUrl,
          colorway,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not post your review.");
        return;
      }

      setReviews((prev) => [data.entry, ...prev]);
      setName("");
      setRating(5);
      setReview("");
      setImageUrl(null);
      setShowForm(false);
      setSuccess("Thank you! Your photo and experience are now in the gallery.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      id="customer-gallery"
      className="mt-16 border-t border-[rgba(255,255,255,0.09)] pt-12 space-y-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="mint" className="mb-3">
            Customer Gallery
          </Badge>
          <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
            ORoX on real desks
          </h2>
          <p className="mt-2 text-sm text-orox-muted">
            Photos and reviews from the ORoX community. Post a picture with your
            robot and share your experience.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => {
            if (!account) {
              openAuthModal(
                "Create an account to share your ORoX photo and review. View-only mode only allows browsing."
              );
              return;
            }
            setShowForm((v) => !v);
            setError(null);
            setSuccess(null);
          }}
          className="shrink-0"
        >
          {showForm ? (
            <span className="inline-flex items-center gap-2">
              <X className="h-4 w-4" />
              Close form
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Share an experience
            </span>
          )}
        </Button>
      </div>

      {success && (
        <div
          role="status"
          className="rounded-2xl border border-[#26E0C7]/35 bg-[#26E0C7]/10 px-4 py-3 text-sm text-[#26E0C7]"
        >
          {success}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-[24px] border border-[rgba(255,255,255,0.12)] bg-[#121214] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.08)] pb-4">
            <div>
              <h3 className="font-heading text-lg font-semibold text-orox-text">
                Share your ORoX experience
              </h3>
              <p className="text-xs text-orox-muted">
                Upload a photo with your robot, rate it, and write a quick review.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-orox-muted">Rating:</span>
              <StarRating value={rating} onChange={setRating} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="gallery-name"
                className="mb-1.5 block text-xs font-medium text-orox-muted"
              >
                Your Name
              </label>
              <Input
                id="gallery-name"
                required
                placeholder="Alex M."
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="gallery-colorway"
                className="mb-1.5 block text-xs font-medium text-orox-muted"
              >
                ORoX Edition
              </label>
              <CustomSelect
                id="gallery-colorway"
                value={colorway}
                onChange={setColorway}
                options={[
                  { value: "Combo", label: "Combo (Head + Body)" },
                  { value: "Head", label: "Head Only" },
                  { value: "Body", label: "Body Only" },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-orox-muted">
              Photo with ORoX
            </label>
            {imageUrl ? (
              <div className="relative inline-block overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#0A0A0B]">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="max-h-56 w-auto object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImageUrl(null)}
                  aria-label="Remove photo"
                  className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[rgba(255,255,255,0.18)] bg-[#0A0A0B] px-4 py-8 text-center hover:border-[#26E0C7]/50 transition-colors">
                <Camera className="h-6 w-6 text-[#26E0C7]" />
                <span className="text-sm text-orox-text">
                  Click to upload a photo with your robot
                </span>
                <span className="text-xs text-orox-muted">
                  PNG, JPG, or WEBP up to 2.5 MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <div>
            <label
              htmlFor="gallery-review"
              className="mb-1.5 block text-xs font-medium text-orox-muted"
            >
              Your Experience / Review
            </label>
            <Textarea
              id="gallery-review"
              rows={4}
              required
              placeholder="Tell us how ORoX fits into your desk routine..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300"
            >
              {error}
            </p>
          )}

          <Button type="submit" size="lg" disabled={busy} className="w-full">
            {busy ? (
              <NewtonsCradleLoader size={20} color="currentColor" label="Posting review" />
            ) : (
              "Post Photo & Review"
            )}
          </Button>
        </form>
      )}

      {reviews.length === 0 ? (
        <div className="rounded-[22px] border border-[rgba(255,255,255,0.09)] bg-[#121214] p-8 text-center">
          <p className="text-sm text-orox-muted">
            No customer photos yet. Be the first to share your ORoX setup!
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
        {reviews.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-[22px] border border-[rgba(255,255,255,0.09)] bg-[#121214] flex flex-col"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0A0B] flex items-center justify-center">
              <img
                src={item.imageUrl}
                alt={`ORoX shared by ${item.name}`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-1 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-orox-text">
                    {item.name}
                  </span>
                  {item.colorway && (
                    <Badge variant="mint">{item.colorway}</Badge>
                  )}
                </div>
                <div
                  className="text-base tracking-tight text-[#6f00ff]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {"★".repeat(item.rating)}
                  <span className="text-[#444]">
                    {"★".repeat(Math.max(0, 5 - item.rating))}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-orox-muted">
                {item.review}
              </p>

              <p className="text-[11px] text-[#6E6E76]">
                {new Date(item.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </article>
        ))}
        </div>
      )}
    </section>
  );
}
