import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingCTA from "@/components/BookingCTA";
import { getPostBySlug, getAllSlugs } from "@/lib/blog";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function renderContent(content: string) {
  const blocks = content.split("\n\n");
  return blocks.map((block, index) => {
    if (block.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="mt-10 font-display text-2xl font-medium text-navy"
        >
          {block.replace("## ", "")}
        </h2>
      );
    }
    if (block.startsWith("**") && block.includes(":**")) {
      const [title, ...rest] = block.split(":**");
      return (
        <p key={index} className="mt-4 font-body text-base font-normal leading-relaxed text-slate">
          <strong className="font-medium text-navy">{title.replace(/\*\*/g, "")}:</strong>
          {rest.join(":**")}
        </p>
      );
    }
    if (block.startsWith("- ")) {
      const items = block.split("\n").filter((line) => line.startsWith("- "));
      return (
        <ul key={index} className="mt-4 list-inside list-disc space-y-2 font-body text-base font-normal leading-relaxed text-slate">
          {items.map((item, i) => (
            <li key={i}>{item.replace("- ", "")}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={index} className="mt-4 font-body text-base font-normal leading-relaxed text-slate">
        {block}
      </p>
    );
  });
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <article>
            <Link href="/blog" className="text-link text-sm">
              ← Back to Blog
            </Link>
            <time className="mt-6 block font-body text-sm font-normal text-slate/80">
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="mt-3 font-display text-4xl font-semibold text-navy md:text-5xl">
              {post.title}
            </h1>
            {post.image && (
              <div className="mt-8 overflow-hidden rounded border-2 border-sky">
                <Image
                  src={post.image}
                  alt=""
                  width={1200}
                  height={600}
                  className="h-64 w-full object-cover md:h-80"
                />
              </div>
            )}
            <div className="mt-8">{renderContent(post.content)}</div>
          </article>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <BookingCTA variant="sidebar" />
          </div>
        </div>
      </div>
    </section>
  );
}
