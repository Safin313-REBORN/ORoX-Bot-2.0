import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getDataDir } from "@/lib/data-dir";

export interface GalleryReview {
  id: string;
  name: string;
  rating: number;
  review: string;
  imageUrl: string;
  colorway?: string;
  createdAt: string;
}

const GALLERY_FILE = path.join(getDataDir(), "customer-gallery.json");

export async function getGalleryReviews(): Promise<GalleryReview[]> {
  try {
    const raw = await fs.readFile(GALLERY_FILE, "utf8");
    const parsed = JSON.parse(raw) as GalleryReview[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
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
