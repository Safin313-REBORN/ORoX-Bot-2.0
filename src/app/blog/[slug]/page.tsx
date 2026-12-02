import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const blocks = post.content.trim().split("\n\n");

  return (
    <article className="mx-auto max-w-[760px] px-5 py-14">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-orox-muted hover:text-[#26E0C7]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Updates
      </Link>

      <div className="mt-6 flex items-center gap-3">
        <Badge variant="mint">{post.tag}</Badge>
        <time className="text-xs text-orox-muted" dateTime={post.date}>
          {post.date}
        </time>
      </div>

      <h1 className="mt-4 font-heading text-3xl font-bold text-orox-text sm:text-4xl">
        {post.title}
      </h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-orox-muted">
        {blocks.map((block, idx) => {
          if (block.startsWith("## ")) {
            return (
              <h2
                key={idx}
                className="pt-4 font-heading text-2xl font-semibold text-orox-text"
              >
                {block.replace("## ", "")}
              </h2>
            );
          }
          if (block.startsWith("- ")) {
            const items = block
              .split("\n")
              .map((line) => line.replace(/^- /, ""));
            return (
              <ul key={idx} className="list-disc space-y-2 pl-6">
                {items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            );
          }
          return <p key={idx}>{block}</p>;
        })}
      </div>
    </article>
  );
}
