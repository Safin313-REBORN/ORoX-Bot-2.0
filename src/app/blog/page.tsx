import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { getGalleryReviews } from "@/lib/gallery";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { CustomerGallery } from "@/components/blog/CustomerGallery";

export const metadata: Metadata = {
  title: "Blog & Updates",
  description:
    "Product milestones, engineering notes, and updates from the ORoX team.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = getAllPosts();
  const reviews = await getGalleryReviews();

  return (
    <div className="mx-auto max-w-[900px] px-5 pt-28 pb-16">
      <Badge variant="indigo" className="mb-3">
        Updates
      </Badge>
      <h1 className="font-heading text-4xl font-bold text-orox-text sm:text-5xl">
        ORoX Journal
      </h1>
      <p className="mt-3 text-base text-orox-muted">
        Engineering notes, design stories, and launch milestones.
      </p>

      <div className="mt-10 space-y-5">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="block">
            <Card>
              <div className="flex flex-wrap items-center gap-3 text-xs text-orox-muted">
                <Badge variant="mint">{post.tag}</Badge>
                <time dateTime={post.date}>{post.date}</time>
              </div>
              <CardTitle className="mt-3 text-xl">{post.title}</CardTitle>
              <CardDescription className="mt-2">{post.excerpt}</CardDescription>
            </Card>
          </Link>
        ))}
      </div>

      <CustomerGallery initialReviews={reviews} />
    </div>
  );
}
