import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addGalleryReview, getGalleryReviews } from "@/lib/gallery";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getSessionAccount } from "@/lib/session";

const RASTER_DATA_URL_RE =
  /^data:image\/(?:png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;

const galleryPostSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters)")
    .max(60, "Name is too long"),
  rating: z.number().int().min(1, "Please select a star rating").max(5),
  review: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your experience")
    .max(600, "Review must be under 600 characters"),
  imageUrl: z
    .string()
    .refine(
      (val) => RASTER_DATA_URL_RE.test(val) && val.length <= 3_500_000,
      "Please upload a valid image (PNG, JPG, or WEBP under 2.5 MB)"
    ),
  colorway: z.string().trim().max(24).optional(),
});

export async function GET() {
  const reviews = await getGalleryReviews();
  return NextResponse.json({ reviews }, { status: 200 });
}

export async function POST(req: NextRequest) {
  const sessionAccount = getSessionAccount(req);
  if (!sessionAccount) {
    return NextResponse.json(
      { error: "Please sign in to post a review." },
      { status: 401 }
    );
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`gallery:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = galleryPostSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid submission.",
      },
      { status: 400 }
    );
  }

  const entry = await addGalleryReview(parsed.data);
  return NextResponse.json({ entry }, { status: 201 });
}
