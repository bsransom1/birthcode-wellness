import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on Birthcode health diagrams, TCM, and root cause work from Birthcode Wellness.",
};

export default function BlogPage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h1 className="font-display text-4xl font-semibold text-navy md:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl font-body text-xl font-normal text-slate">
          Notes on Birthcode analysis, TCM, and finding root causes in your health.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded border border-divider p-8 transition-colors hover:border-teal/40"
            >
              <time className="font-body text-sm font-normal text-slate/80">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <h2 className="mt-3 font-display text-2xl font-medium text-navy">
                {post.title}
              </h2>
              <p className="mt-3 font-body text-base font-normal leading-relaxed text-slate">
                {post.excerpt}
              </p>
              <Link href={`/blog/${post.slug}`} className="text-link mt-4 inline-block">
                Read More →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
