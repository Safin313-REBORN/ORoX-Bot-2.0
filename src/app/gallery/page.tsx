import type { Metadata } from "next";
import { getGalleryReviews } from "@/lib/gallery";
import { Badge } from "@/components/ui/badge";
import { OfficialGalleryGrid } from "@/components/gallery/OfficialGalleryGrid";
import { CustomerGallery } from "@/components/blog/CustomerGallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Official ORoX hardware photography, expressive moods, and real desk setups from the ORoX community.",
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const reviews = await getGalleryReviews();

  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-5 pt-24 sm:pt-28 pb-16">
      <Badge variant="indigo" className="mb-3">
        Gallery
      </Badge>
      <h1 className="font-heading text-3xl font-bold text-orox-text sm:text-5xl">
        ORoX Gallery
      </h1>
      <p className="mt-3 max-w-2xl text-base text-orox-muted">
        Official studio photography, everyday desk moments, and setups shared by
        the ORoX community.
      </p>

      <OfficialGalleryGrid />
      <CustomerGallery initialReviews={reviews} />
    </div>
  );
}
