import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides on verification, account recovery, security, and growth.",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid px-5 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <span className="eyebrow inline-block">Blog</span>
          <h1 className="mt-4 font-display text-4xl font-semibold text-mist-100 sm:text-5xl">
            Field notes from the case console.
          </h1>
          <p className="mt-5 max-w-lg text-base text-mist-500">
            Practical guides on verification, recovery, security, and growth — written from
            patterns we see across real cases.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass-panel glass-panel-hover group flex flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wide text-signal-cyan/80">
                    {post.category}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-mist-700 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-cyan"
                  />
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold text-mist-100">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-500">{post.excerpt}</p>
                <div className="mt-5 flex items-center gap-3 border-t border-white/[0.06] pt-4 text-xs text-mist-700">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
