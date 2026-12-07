import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

export interface GalleryReview {
  id: string;
  name: string;
  rating: number;
  review: string;
  imageUrl: string;
  colorway?: string;
  createdAt: string;
}

const GALLERY_FILE = path.join(process.cwd(), ".data", "customer-gallery.json");

const SEED_REVIEWS: GalleryReview[] = [
  {
    id: "seed-1",
    name: "Amina R.",
    rating: 5,
    colorway: "Ember",
    review:
      "Kept ORoX next to my monitor during a 3-hour focus sprint. The gentle haptic purr when you tap its head makes a real difference.",
    imageUrl: "/images/orox-logo-stacked.svg",
    createdAt: "2026-11-28T10:15:00.000Z",
  },
  {
    id: "seed-2",
    name: "Tariq M.",
    rating: 5,
    colorway: "Cloud",
    review:
      "Offline mode is my favorite part—even without Wi-Fi it still shows emotions, clock, and focus timers right on the desk.",
    imageUrl: "/images/orox-logo-horizontal.svg",
    createdAt: "2026-12-01T14:30:00.000Z",
  },
];

export async function getGalleryReviews(): Promise<GalleryReview[]> {
  try {
    const raw = await fs.readFile(GALLERY_FILE, "utf8");
    const parsed = JSON.parse(raw) as GalleryReview[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_REVIEWS;
  } catch {
    return SEED_REVIEWS;
  }
}

export async function addGalleryReview(input: {
  name: string;
  rating: number;
  review: string;
  imageUrl: string;
  colorway?: string;
}): Promise<GalleryReview> {
  const existing = await getGalleryReviews();
  const entry: GalleryReview = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    rating: input.rating,
    review: input.review.trim(),
    imageUrl: input.imageUrl,
    colorway: input.colorway?.trim() || undefined,
    createdAt: new Date().toISOString(),
  };

  const next = [entry, ...existing];
  await fs.mkdir(path.dirname(GALLERY_FILE), { recursive: true });
  await fs.writeFile(GALLERY_FILE, JSON.stringify(next, null, 2), "utf8");
  return entry;
}
